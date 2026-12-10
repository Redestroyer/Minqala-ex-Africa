import GameEngine from "@/lib/GameEngine";
import type { GameEngineOptions, BoardState, PlayerIndex, PlayerRecord, MoveInfo } from "@/lib/GameEngine";
import { useReducer } from "preact/hooks";
import useUpdater from "./useUpdater";

export type UseGameEngineOptions = GameEngineOptions;
export type GameEngineHook = {
  board: BoardState;
  setBoard(value: BoardState): void;
  currentPlayer: PlayerIndex;
  setCurrentPlayer(value: PlayerIndex): void;
  gameOver: boolean;
  winner: null | PlayerIndex | "draw";
  finishGame(winner: PlayerIndex | "draw"): void;
  started: boolean;
  playerNames: PlayerRecord;
  setPlayerNames(value: Partial<PlayerRecord>): void;
  playerInputs: PlayerRecord;
  setPlayerInputs(value: Partial<PlayerRecord>): void;
  infoMessage: string;
  setInfoMessage(value: string): void;
  lastMove: MoveInfo;
  pushMove(value: MoveInfo): void;
  currentPlayerName: string;
  isOwnPit(player: PlayerIndex, index: number): boolean;
  getMancalaForPlayer(player: PlayerIndex): number;
  isPlayerPitRowEmpty(player: PlayerIndex): boolean;
  collectRemainingSeeds(): void;
  determineWinner(): PlayerIndex | "draw";
  checkEndGame(): boolean;
  checkEndGame(winThreshold: number): boolean;
  resetGame(): void;
  goToStart(): void;
  handleInputChange(player: keyof PlayerRecord, value: string): void;
  startGame(): void;
  gameStatus(): string;
}
// function useGameEngine_pureHook({ initialInfoMessage = "Insira os nomes e comece a partida.", startingPlayer }: UseGameEngineOptions): GameEngineHook {
//   const [board, setBoard] = useState<BoardState>(INITIAL_BOARD);
//   const [currentPlayer, setCurrentPlayer] = useState<PlayerIndex>(() => startingPlayer ?? (Math.random() < 0.5 ? 1 : 2));
//   const [gameOver, setGameOver] = useState(false);
//   const [winner, setWinner] = useState<null | PlayerIndex | "draw">(null);
//   const [started, setStarted] = useState(false);
//   const [playerNames, setPlayerNames] = useState({ player1: "Jogador 1", player2: "Jogador 2" });
//   const [playerInputs, setPlayerInputs] = useState({ player1: "", player2: "" });
//   const [infoMessage, setInfoMessage] = useState(initialInfoMessage);
//   const [lastMove, setLastMove] = useState<MoveInfo>({ index: null, capture: false, extraTurn: false });

//   const currentPlayerName = playerNames[`player${currentPlayer}`];

//   function isOwnPit(player: PlayerIndex, index: number): boolean {
//     return player === 1 ? player1Pits.includes(index) : player2Pits.includes(index);
//   }
//   function getMancalaForPlayer(player: PlayerIndex): number {
//     return player === 1 ? player1Mancala : player2Mancala;
//   }

//   function isPlayerPitRowEmpty(player: PlayerIndex, boardState: BoardState) {
//     const pits = player === 1 ? player1Pits : player2Pits;
//     return pits.every((index) => boardState[index] === 0);
//   }

//   function collectRemainingSeeds(boardState: BoardState): BoardState {
//     const nextBoard = [...boardState];
//     if (isPlayerPitRowEmpty(1, nextBoard) && !isPlayerPitRowEmpty(2, nextBoard)) {
//       const remaining = player2Pits.reduce((sum, index) => sum + nextBoard[index]!, 0);
//       player2Pits.forEach((index) => {
//         nextBoard[index] = 0;
//       });
//       nextBoard[player2Mancala]! += remaining;
//     }

//     if (isPlayerPitRowEmpty(2, nextBoard) && !isPlayerPitRowEmpty(1, nextBoard)) {
//       const remaining = player1Pits.reduce((sum, index) => sum + nextBoard[index]!, 0);
//       player1Pits.forEach((index) => {
//         nextBoard[index] = 0;
//       });
//       nextBoard[player1Mancala]! += remaining;
//     }

//     return nextBoard;
//   }

//   function determineWinner(boardState: BoardState): PlayerIndex | "draw" {
//     if (boardState[player1Mancala]! > boardState[player2Mancala]!) return 1;
//     if (boardState[player2Mancala]! > boardState[player1Mancala]!) return 2;
//     return "draw";
//   };

//   function checkEndGame(boardState: BoardState, options: { winThreshold?: number } = {}) {
//     const { winThreshold } = options;

//     if (winThreshold) {
//       if (boardState[player1Mancala]! >= winThreshold) {
//         setGameOver(true);
//         setWinner(1);
//         setInfoMessage(
//           `Vitória instantânea! ${playerNames.player1} alcançou ${boardState[player1Mancala]} sementes (maioria de 48). Pontuação: ${playerNames.player1} ${boardState[player1Mancala]} x ${boardState[player2Mancala]} ${playerNames.player2}.`
//         );
//         return true;
//       }
//       if (boardState[player2Mancala]! >= winThreshold) {
//         setGameOver(true);
//         setWinner(2);
//         setInfoMessage(
//           `Vitória instantânea! ${playerNames.player2} alcançou ${boardState[player2Mancala]} sementes (maioria de 48). Pontuação: ${playerNames.player2} ${boardState[player2Mancala]} x ${boardState[player1Mancala]} ${playerNames.player1}.`
//         );
//         return true;
//       }
//       if (boardState[player1Mancala] === 24 && boardState[player2Mancala] === 24) {
//         setGameOver(true);
//         setWinner("draw");
//         setInfoMessage("Empate! Ambos os jogadores atingiram 24 sementes.");
//         return true;
//       }
//     }

//     const player1Empty = isPlayerPitRowEmpty(1, boardState);
//     const player2Empty = isPlayerPitRowEmpty(2, boardState);
//     if (player1Empty || player2Empty) {
//       const collectedBoard = collectRemainingSeeds(boardState);
//       setGameOver(true);
//       const finalWinner = determineWinner(collectedBoard);
//       setWinner(finalWinner);
//       setBoard(collectedBoard);
//       const finalText =
//         finalWinner === "draw"
//           ? "Empate!"
//           : `${playerNames[`player${finalWinner}`]} venceu.`;
//       setInfoMessage(
//         `${finalText} Pontuação final — ${playerNames.player1}: ${collectedBoard[player1Mancala]}, ${playerNames.player2}: ${collectedBoard[player2Mancala]}.`
//       );
//       return true;
//     }
//     return false;
//   }
  

//   function resetGame() {
//     setBoard(INITIAL_BOARD);
//     setCurrentPlayer(Math.random() < 0.5 ? 1 : 2);
//     setGameOver(false);
//     setWinner(null);
//     setLastMove({ index: null, capture: false, extraTurn: false });
//     setInfoMessage("Partida reiniciada. Boa sorte!");
//   }

//   function goToStart() {
//     setStarted(false);
//     setBoard(INITIAL_BOARD);
//     setCurrentPlayer(1);
//     setGameOver(false);
//     setWinner(null);
//     setLastMove({ index: null, capture: false, extraTurn: false });
//     setInfoMessage(initialInfoMessage);
//     setPlayerInputs(playerNames);
//   }

//   function handleInputChange(player: `player${PlayerIndex}`, value: string) {
//     setPlayerInputs((prev) => ({ ...prev, [player]: value }));
//   }

//   function startGame() {
//     const names = {
//       player1: playerInputs.player1.trim() || "Jogador 1",
//       player2: playerInputs.player2.trim() || "Jogador 2",
//     };
//     const firstPlayer = Math.random() < 0.5 ? 1 : 2;
//     setPlayerNames(names);
//     setStarted(true);
//     setCurrentPlayer(firstPlayer);
//     setInfoMessage(`Bem-vindo, ${names.player1} e ${names.player2}! ${names[`player${firstPlayer}`]} começa.`);
//   }

//   function gameStatus() {
//     if (!started) {
//       return "Preparando partida...";
//     }
//     if (gameOver && winner) {
//       if (winner === "draw") return "Empate!";
//       return `Fim de jogo: vencedor é ${playerNames[`player${winner}`]}`;
//     }
//     return `Vez de: ${currentPlayerName}`;
//   }

//   return {
//     board,
//     setBoard,
//     currentPlayer,
//     setCurrentPlayer,
//     gameOver,
//     setGameOver,
//     winner,
//     setWinner,
//     started,
//     setStarted,
//     playerNames,
//     setPlayerNames,
//     playerInputs,
//     setPlayerInputs,
//     infoMessage,
//     setInfoMessage,
//     lastMove,
//     setLastMove,
//     currentPlayerName,
//     isOwnPit,
//     getMancalaForPlayer,
//     isPlayerPitRowEmpty,
//     collectRemainingSeeds,
//     determineWinner,
//     checkEndGame,
//     resetGame,
//     goToStart,
//     handleInputChange,
//     startGame,
//     gameStatus,
//   };
// }
function useGameEngine_class(options: GameEngineOptions): GameEngineHook {
  const forceUpdate = useUpdater();
  type Action = {
    action: "setBoard";
    value: BoardState;
  } | {
    action: "setCurrentPlayer";
    value: PlayerIndex;
  } | {
    action: "finishGame";
    winner: PlayerIndex | "draw"
  } | {
    action: "start";
  } | {
    action: "setPlayerNames";
    player1?: string;
    player2?: string;
  } | {
    action: "setPlayerInputs";
    player1?: string;
    player2?: string;
  } | {
    action: "setInfoMessage";
    value: string;
  } | {
    action: "pushMove";
    index: null | number;
    capture: boolean;
    extraTurn: boolean;
  } | ({
    action: "resetGame";
  } & GameEngineOptions) | {
    action: "handleInput";
    player: keyof PlayerRecord;
    value: string;
  } | {
    action: "startGame";
  } | {
    action: "collectRemainingSeeds";
  } | {
    action: "checkEndGame";
  };
  function reducer(engine: GameEngine, action: Action): GameEngine {
    switch (action.action) {
      case "setBoard":
        engine.board = action.value;
        break;
      case "setCurrentPlayer":
        engine.currentPlayer = action.value;
        break;
      case "finishGame":
        engine.finishGame(action.winner);
        break;
      case "start":
        engine.startGame();
        break;
      case "setPlayerNames":
        engine.setPlayerNames(action)
        break;
      case "setPlayerInputs":
        engine.setPlayerInputs(action)
        break;
      case "setInfoMessage":
        engine.infoMessage = action.value;
        break;
      case "pushMove":
        engine.pushMove(action);
        break;
      case "resetGame":
        engine.resetGame(action);
        break;
      case "handleInput":
        engine.setPlayerNames({ [action.player]: action.value });
        break;
      case "startGame":
        engine.startGame();
        break;
      case "collectRemainingSeeds":
        engine.collectRemainingSeeds();
        break;
      case "checkEndGame":
        engine.checkEndGame();
        break;
      default:
        action satisfies never;
        throw new Error(`Invalid action ${(action as { action: string; }).action}`);
    }
    forceUpdate();
    return engine;
  }
  const [engine, dispatcher] = useReducer(reducer, options, options => new GameEngine(options));

  const { board, currentPlayer, gameOver, winner, started, playerNames, playerInputs, infoMessage, currentPlayerName, lastMove } = engine;
  return {
    board,
    setBoard(value) {
      dispatcher({ action: "setBoard", value });
    },
    currentPlayer,
    currentPlayerName,
    setCurrentPlayer(value) {
      dispatcher({ action: "setCurrentPlayer", value })
    },
    started,
    gameOver,
    winner,
    startGame() {
      dispatcher({ action: "startGame" });
    },
    finishGame(winner) {
      dispatcher({ action: "finishGame", winner });
    },
    playerNames,
    setPlayerNames(value) {
      dispatcher({ action: "setPlayerNames", ...value });
    },
    playerInputs,
    setPlayerInputs(value) {
      dispatcher({ action: "setPlayerInputs", ...value });
    },
    infoMessage,
    setInfoMessage(value) {
      dispatcher({ action: "setInfoMessage", value });
    },
    lastMove: lastMove ?? { index: null, capture: false, extraTurn: false },
    pushMove(value) {
      dispatcher({ action: "pushMove", ...value });
    },
    collectRemainingSeeds() {
      dispatcher({ action: "collectRemainingSeeds" });
    },
    determineWinner() {
      return engine.determineWinner() ?? "draw";
    },
    checkEndGame() {
      dispatcher({ action: "checkEndGame" });
      return engine.gameOver;
    },
    gameStatus() {
      if (!started) {
        return "Preparando partida...";
      }
      if (gameOver && winner) {
        if (winner === "draw") return "Empate!";
        return `Fim de jogo: vencedor é ${playerNames[`player${winner}`]}`;
      }
      return `Vez de: ${currentPlayerName}`;
    },
    getMancalaForPlayer(player) {
      return engine.getMancalaIndexForPlayer(player);
    },
    goToStart() {
      const opt: GameEngineOptions = { startingPlayer: 1, playerInputs: playerNames };
      if (options.initialInfoMessage) opt.initialInfoMessage = options.initialInfoMessage;
      dispatcher({ action: "resetGame", ...opt });
    },
    handleInputChange(player, value) {
      dispatcher({ action: "handleInput", player, value });
    },
    isOwnPit(player, index) {
      return engine.isOwnPit(player, index);
    },
    isPlayerPitRowEmpty(player) {
      return engine.isPlayerPitRowEmpty(player);
    },
    resetGame() {
      dispatcher({ action: "resetGame", initialInfoMessage: "Partida reiniciada. Boa sorte!" });
    },
  }
}
const useGameEngine: (options: GameEngineOptions) => GameEngineHook = useGameEngine_class;
export default useGameEngine;
