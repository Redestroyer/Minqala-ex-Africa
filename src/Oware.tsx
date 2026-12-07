import { useEffect } from "preact/hooks";
import useGameEngine, { player1Pits, player2Pits, type BoardState, type PlayerIndex } from "@/hooks/useGameEngine";
import StartupScreen from "@/components/StartupScreen";
import GameBoard from "@/components/GameBoard";
// @ts-ignore
import "./MancalaGame.css";

const RULES = [
  "12 casas começam com 4 sementes; cada Armazém inicia com 0.",
  "Clique em uma casa do seu lado para semear anti-horário.",
  "Pule AMBOS os Armazéns enquanto distribui sementes — sementes só entram por capturas.",
  "Se uma casa tiver 12+ sementes (volta completa), a própria casa de origem é pulada.",
  "Capture quando a última semente cair em casa adversária deixando-a com 2 ou 3 sementes.",
  "Você também captura casas anteriores se tiverem 2 ou 3 sementes (efeito cascata).",
  "Grand Slam proibido: capturas que deixariam o adversário sem nenhuma semente são anuladas.",
  "Se o adversário não tiver sementes, você é obrigado a alimentá-lo (se possível).",
  "Vitória imediata com 25 sementes (maioria absoluta das 48 sementes do jogo).",
];

// ---------------------------------------------------------------------------
// Funções puras para a regra de alimentação obrigatória (Feed Rule)
// ---------------------------------------------------------------------------

/**
 * Simula a semeadura de uma casa e retorna o tabuleiro resultante.
 * Pula os dois armazéns (índices 6 e 13) e a casa de origem (regra de 12+ sementes), sem modificar o board original.
 */
export function simulateSowing(board: BoardState, pitIndex: number): BoardState {
  const nextBoard = [...board];
  let stones = nextBoard[pitIndex]!;
  nextBoard[pitIndex] = 0;
  let currentIndex = pitIndex;
  while (stones > 0) {
    currentIndex = (currentIndex + 1) % 14;
    if (currentIndex == 6 || currentIndex == 13) continue;
    if (currentIndex == pitIndex) continue; // Pula a casa de origem no Oware
    nextBoard[currentIndex]! += 1;
    stones -= 1;
  }
  return nextBoard;
};

/**
 * Verifica se semear a partir de pitIndex dá ao menos uma semente ao adversário.
 */
export function wouldFeedOpponent(board: BoardState, pitIndex: number, player: PlayerIndex) {
  const opponentPits = player === 1 ? player2Pits : player1Pits;
  const simBoard = simulateSowing(board, pitIndex);
  return opponentPits.some((i) => simBoard[i]! > 0);
};

function isOpponentPit(player: PlayerIndex, index: number) {
  return player === 1 ? player2Pits.includes(index) : player1Pits.includes(index);
};

export function executeOwareCapture(board: BoardState, lastIndex: number, player: PlayerIndex): {
  nextBoard: BoardState;
  capturedTotal: number;
  grandSlamCancelled: boolean;
} {
  // LÓGICA DO OWARE: Captura se cair em casa adversária e a deixar com 2 ou 3 sementes (Efeito Cascata)
  const nextBoard = [...board];
  const opponentPits = player == 1 ? player2Pits : player1Pits;

  let checkIdx = lastIndex;
  let capturedTotal = 0;
  const capturedPits = [];

  while (isOpponentPit(player, checkIdx) && (nextBoard[checkIdx] == 2 || nextBoard[checkIdx] == 3)) {
    capturedTotal += nextBoard[checkIdx]!;
    capturedPits.push({ index: checkIdx, count: nextBoard[checkIdx]! });
    nextBoard[checkIdx] = 0;

    checkIdx = (checkIdx - 1 + 14) % 14;
    if (checkIdx == 6 || checkIdx == 13) {
      checkIdx = (checkIdx - 1 + 14) % 14;
    }
  }

  // Regra do Grand Slam: se a captura zerar todas as casas do adversário, a captura é proibida/anulada!
  const wouldLeaveOpponentEmpty = opponentPits.every((i) => nextBoard[i] == 0);
  if (capturedTotal > 0 && wouldLeaveOpponentEmpty) {
    // Reverte as sementes capturadas para suas casas originais.
    capturedPits.forEach(({ index: pIdx, count }) => {
      nextBoard[pIdx] = count;
    });
    return { nextBoard, capturedTotal: 0, grandSlamCancelled: true };
  }

  return { nextBoard, capturedTotal, grandSlamCancelled: false };
}

// ---------------------------------------------------------------------------

const OwareGame = () => {
  const {
    board,
    setBoard,
    currentPlayer,
    setCurrentPlayer,
    gameOver,
    started,
    playerNames,
    playerInputs,
    infoMessage,
    setInfoMessage,
    lastMove,
    setLastMove,
    currentPlayerName,
    isOwnPit,
    getMancalaForPlayer,
    checkEndGame,
    resetGame,
    goToStart,
    handleInputChange,
    startGame,
    gameStatus,
  } = useGameEngine({});

  // ---------------------------------------------------------------------------
  // Feed Rule: calcula quais casas são válidas para o turno atual.
  // Quando o adversário não tem sementes, apenas cavidades que alimentam
  // o adversário são permitidas.
  // ---------------------------------------------------------------------------
  const validPitsSet: Set<number> | null = (() => {
    if (gameOver || !started) return null;

    const [myOwnPits, myOpponentPits] = currentPlayer == 1
      ? [player1Pits, player2Pits]
      : [player2Pits, player1Pits];

    const opponentIsEmpty = myOpponentPits.every((i) => board[i] == 0);
    const activePits = myOwnPits.filter((i) => board[i]! > 0);

    if (!opponentIsEmpty) {
      // Regra normal: qualquer casa com sementes é válida.
      return new Set(activePits);
    }

    // Adversário sem sementes: restringir a apenas casas que o alimentam.
    const feedingPits = activePits.filter((i) => wouldFeedOpponent(board, i, currentPlayer));
    return new Set(feedingPits); // Set vazio = nenhuma jogada possível (tratado no useEffect)
  })()

  // ---------------------------------------------------------------------------
  // Auto-fim: se o adversário não tem sementes e nenhuma casa pode alimentá-lo,
  // o jogo termina e o jogador atual recolhe suas sementes restantes.
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!started || gameOver) return;

    const myOwnPits = currentPlayer == 1 ? player1Pits : player2Pits;
    const myOpponentPits = currentPlayer == 1 ? player2Pits : player1Pits;

    const opponentIsEmpty = myOpponentPits.every((i) => board[i] == 0);
    if (!opponentIsEmpty) return;

    const activePits = myOwnPits.filter((i) => board[i]! > 0);
    const canFeed = activePits.some((i) => wouldFeedOpponent(board, i, currentPlayer));

    if (!canFeed) {
      // Não há alimentação possível: o jogador atual coleta suas sementes e o jogo encerra.
      checkEndGame(board, { winThreshold: 25 });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPlayer, started]);

  // ---------------------------------------------------------------------------

  function handlePitClick(index: number) {
    if (gameOver) return;
    if (!isOwnPit(currentPlayer, index)) return;
    if (board[index] === 0) return;
    // Feed Rule: bloqueia a jogada se não estiver no conjunto de jogadas válidas.
    const validPits = validPitsSet;
    if (validPits != null && !validPits.has(index)) return;

    let nextBoard = [...board];
    let stones = nextBoard[index]!;
    nextBoard[index] = 0;
    let currentIndex = index;

    // LÓGICA DO OWARE: Pula AMBOS os Armazéns e a casa de origem se completar a volta (12+ sementes)
    while (stones > 0) {
      currentIndex = (currentIndex + 1) % 14;
      if (currentIndex === 6 || currentIndex === 13) continue;
      if (currentIndex === index) continue; // Pula a casa de origem no Oware
      nextBoard[currentIndex]! += 1;
      stones -= 1;
    }

    const lastIndex = currentIndex;
    const ownMancala = getMancalaForPlayer(currentPlayer);
    const opponentPlayer = currentPlayer == 1 ? 2 : 1;
    const selectedPitLabel = currentPlayer == 1 ? `P1-${index + 1}` : `P2-${index - 6}`;
    const moveMessage = [`${currentPlayerName} semeou ${board[index]} sementes de ${selectedPitLabel}.`];

    const { nextBoard: _nextBoard, grandSlamCancelled, capturedTotal } = executeOwareCapture(nextBoard, lastIndex, currentPlayer);
    nextBoard = _nextBoard;
    if (grandSlamCancelled) {
      moveMessage.push("Captura anulada! No Oware é proibido capturar todas as sementes do adversário (Grand Slam). As sementes permanecem no tabuleiro.");
    } else if (capturedTotal > 0) {
      nextBoard[ownMancala]! += capturedTotal;
      moveMessage.push(`Grande jogada! Captura em cascata rendeu ${capturedTotal} sementes para o armazém de ${currentPlayerName}.`);
    }

    // LÓGICA DO OWARE: Nunca há turno extra. O turno sempre passa.
    const nextPlayer = opponentPlayer;
    moveMessage.push(`Próximo jogador: ${playerNames[`player${nextPlayer}`]}.`);

    setBoard(nextBoard);
    setLastMove({ index: lastIndex, capture: capturedTotal > 0, extraTurn: false });
    if (!checkEndGame(nextBoard, { winThreshold: 25 })) {
      setCurrentPlayer(nextPlayer);
      setInfoMessage(moveMessage.join(" "));
    }
  };

  const showHelp = () => {
    setInfoMessage(
      "Oware: Semeie pulando os dois armazéns e a casa de origem (12+ sementes). Capture se a última semente cair no lado adversário e deixar 2 ou 3 sementes (efeito cascata). Se a captura for zerar o adversário (Grand Slam), ela é anulada. Se o adversário estiver sem sementes, alimente-o."
    );
  };

  return (
    <div className="mancala-shell">
      <h1>Oware</h1>
      <p className="subtitle">
        Nascido na África Ocidental, o Oware é um jogo focado em cálculo profundo. Não se depositam sementes nos armazéns durante a semeadura, apenas por meio de capturas estratégicas em grupos de dois ou três.
      </p>

      {!started ? (
        <StartupScreen
          title="Bem-vindo ao Oware"
          subtitle="Escolha os nomes dos jogadores e revise as regras antes de começar."
          rules={RULES}
          playerInputs={playerInputs}
          handleInputChange={handleInputChange}
          startGame={startGame}
          idPrefix="oware"
        />
      ) : (
        <GameBoard
          board={board}
          currentPlayer={currentPlayer}
          playerNames={playerNames}
          gameOver={gameOver}
          lastMove={lastMove}
          gameStatus={gameStatus}
          infoMessage={infoMessage}
          isOwnPit={isOwnPit}
          handlePitClick={handlePitClick}
          showHelp={showHelp}
          goToStart={goToStart}
          resetGame={resetGame}
          resetLabel="Reiniciar Oware"
          validPitsSet={validPitsSet}
        />
      )}
    </div>
  );
};

export default OwareGame;