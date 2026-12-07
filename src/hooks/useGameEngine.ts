import { useState } from "preact/hooks";

export type BoardState = number[];
export type PlayerIndex = 1 | 2;
export type MoveInfo = {
  index: null | number;
  capture: boolean;
  extraTurn: boolean;
}

export const INITIAL_BOARD: BoardState = [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0];

export const player1Pits = [0, 1, 2, 3, 4, 5];
export const player2Pits = [7, 8, 9, 10, 11, 12];
export const player1Mancala = 6;
export const player2Mancala = 13;

export type UseGameEngineOptions = {
  initialInfoMessage?: string;
  startingPlayer?: PlayerIndex
};
export default function useGameEngine({ initialInfoMessage = "Insira os nomes e comece a partida.", startingPlayer }: UseGameEngineOptions) {
  const [board, setBoard] = useState<BoardState>(INITIAL_BOARD);
  const [currentPlayer, setCurrentPlayer] = useState<PlayerIndex>(() => startingPlayer ?? (Math.random() < 0.5 ? 1 : 2));
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<null | PlayerIndex | "draw">(null);
  const [started, setStarted] = useState(false);
  const [playerNames, setPlayerNames] = useState({ player1: "Jogador 1", player2: "Jogador 2" });
  const [playerInputs, setPlayerInputs] = useState({ player1: "", player2: "" });
  const [infoMessage, setInfoMessage] = useState(initialInfoMessage);
  const [lastMove, setLastMove] = useState<MoveInfo>({ index: null, capture: false, extraTurn: false });

  const currentPlayerName = playerNames[`player${currentPlayer}`];

  function isOwnPit(player: PlayerIndex, index: number): boolean {
    return player === 1 ? player1Pits.includes(index) : player2Pits.includes(index);
  }
  function getMancalaForPlayer(player: PlayerIndex): number {
    return player === 1 ? player1Mancala : player2Mancala;
  }

  function isPlayerPitRowEmpty(player: PlayerIndex, boardState: BoardState) {
    const pits = player === 1 ? player1Pits : player2Pits;
    return pits.every((index) => boardState[index] === 0);
  }

  function collectRemainingSeeds(boardState: BoardState): BoardState {
    const nextBoard = [...boardState];
    if (isPlayerPitRowEmpty(1, nextBoard) && !isPlayerPitRowEmpty(2, nextBoard)) {
      const remaining = player2Pits.reduce((sum, index) => sum + nextBoard[index]!, 0);
      player2Pits.forEach((index) => {
        nextBoard[index] = 0;
      });
      nextBoard[player2Mancala]! += remaining;
    }

    if (isPlayerPitRowEmpty(2, nextBoard) && !isPlayerPitRowEmpty(1, nextBoard)) {
      const remaining = player1Pits.reduce((sum, index) => sum + nextBoard[index]!, 0);
      player1Pits.forEach((index) => {
        nextBoard[index] = 0;
      });
      nextBoard[player1Mancala]! += remaining;
    }

    return nextBoard;
  }

  function determineWinner(boardState: BoardState): PlayerIndex | "draw" {
    if (boardState[player1Mancala]! > boardState[player2Mancala]!) return 1;
    if (boardState[player2Mancala]! > boardState[player1Mancala]!) return 2;
    return "draw";
  };

  function checkEndGame(boardState: BoardState, options: { winThreshold?: number } = {}) {
    const { winThreshold } = options;

    if (winThreshold) {
      if (boardState[player1Mancala]! >= winThreshold) {
        setGameOver(true);
        setWinner(1);
        setInfoMessage(
          `Vitória instantânea! ${playerNames.player1} alcançou ${boardState[player1Mancala]} sementes (maioria de 48). Pontuação: ${playerNames.player1} ${boardState[player1Mancala]} x ${boardState[player2Mancala]} ${playerNames.player2}.`
        );
        return true;
      }
      if (boardState[player2Mancala]! >= winThreshold) {
        setGameOver(true);
        setWinner(2);
        setInfoMessage(
          `Vitória instantânea! ${playerNames.player2} alcançou ${boardState[player2Mancala]} sementes (maioria de 48). Pontuação: ${playerNames.player2} ${boardState[player2Mancala]} x ${boardState[player1Mancala]} ${playerNames.player1}.`
        );
        return true;
      }
      if (boardState[player1Mancala] === 24 && boardState[player2Mancala] === 24) {
        setGameOver(true);
        setWinner("draw");
        setInfoMessage("Empate! Ambos os jogadores atingiram 24 sementes.");
        return true;
      }
    }

    const player1Empty = isPlayerPitRowEmpty(1, boardState);
    const player2Empty = isPlayerPitRowEmpty(2, boardState);
    if (player1Empty || player2Empty) {
      const collectedBoard = collectRemainingSeeds(boardState);
      setGameOver(true);
      const finalWinner = determineWinner(collectedBoard);
      setWinner(finalWinner);
      setBoard(collectedBoard);
      const finalText =
        finalWinner === "draw"
          ? "Empate!"
          : `${playerNames[`player${finalWinner}`]} venceu.`;
      setInfoMessage(
        `${finalText} Pontuação final — ${playerNames.player1}: ${collectedBoard[player1Mancala]}, ${playerNames.player2}: ${collectedBoard[player2Mancala]}.`
      );
      return true;
    }
    return false;
  }
  

  function resetGame() {
    setBoard(INITIAL_BOARD);
    setCurrentPlayer(Math.random() < 0.5 ? 1 : 2);
    setGameOver(false);
    setWinner(null);
    setLastMove({ index: null, capture: false, extraTurn: false });
    setInfoMessage("Partida reiniciada. Boa sorte!");
  }

  function goToStart() {
    setStarted(false);
    setBoard(INITIAL_BOARD);
    setCurrentPlayer(1);
    setGameOver(false);
    setWinner(null);
    setLastMove({ index: null, capture: false, extraTurn: false });
    setInfoMessage(initialInfoMessage);
    setPlayerInputs(playerNames);
  }

  function handleInputChange(player: `player${PlayerIndex}`, value: string) {
    setPlayerInputs((prev) => ({ ...prev, [player]: value }));
  }

  function startGame() {
    const names = {
      player1: playerInputs.player1.trim() || "Jogador 1",
      player2: playerInputs.player2.trim() || "Jogador 2",
    };
    const firstPlayer = Math.random() < 0.5 ? 1 : 2;
    setPlayerNames(names);
    setStarted(true);
    setCurrentPlayer(firstPlayer);
    setInfoMessage(`Bem-vindo, ${names.player1} e ${names.player2}! ${names[`player${firstPlayer}`]} começa.`);
  }

  function gameStatus() {
    if (!started) {
      return "Preparando partida...";
    }
    if (gameOver && winner) {
      if (winner === "draw") return "Empate!";
      return `Fim de jogo: vencedor é ${playerNames[`player${winner}`]}`;
    }
    return `Vez de: ${currentPlayerName}`;
  }

  return {
    board,
    setBoard,
    currentPlayer,
    setCurrentPlayer,
    gameOver,
    setGameOver,
    winner,
    setWinner,
    started,
    setStarted,
    playerNames,
    setPlayerNames,
    playerInputs,
    setPlayerInputs,
    infoMessage,
    setInfoMessage,
    lastMove,
    setLastMove,
    currentPlayerName,
    isOwnPit,
    getMancalaForPlayer,
    isPlayerPitRowEmpty,
    collectRemainingSeeds,
    determineWinner,
    checkEndGame,
    resetGame,
    goToStart,
    handleInputChange,
    startGame,
    gameStatus,
  };
};
