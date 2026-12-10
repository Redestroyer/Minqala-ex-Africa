export type BoardState = number[];
export type PlayerIndex = 1 | 2;
export type PlayerRecord<T = string> = Record<`player${PlayerIndex}`, T>;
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

export type GameEngineOptions = {
  initialBoard?: BoardState;
  playerNames?: PlayerRecord;
  playerInputs?: PlayerRecord
  startingPlayer?: PlayerIndex;
  initialInfoMessage?: string;
};
export default class GameEngine {
  private _board: BoardState;
  private _currentPlayer: PlayerIndex;
  private _playerNames: PlayerRecord;
  private _playerInputs: PlayerRecord
  private _infoMessage: string;
  private _moves: MoveInfo[] = [];
  private _gameState: {
    stage: "starting";
  } | {
    stage: "ongoing";
  } | {
    stage: "gameover";
    winner: PlayerIndex | "draw";
  };
  
  public constructor(options?: GameEngineOptions) {
    this._board = options?.initialBoard ?? INITIAL_BOARD;
    this._playerNames = { player1: "Jogador 1", player2: "Jogador 2", ...options?.playerNames };
    this._currentPlayer = options?.startingPlayer ?? (Math.random() < 0.5 ? 1 : 2);
    this._infoMessage = options?.initialInfoMessage ?? "Insira os nomes e comece a partida.";
    this._playerInputs = { player1: "", player2: "", ...options?.playerInputs };
    this._gameState = { stage: "starting" };
  }

  public get board() { return this._board.slice(); }
  public set board(value) { this._board = value.slice(0, 14); }

  public get currentPlayer() { return this._currentPlayer; }
  public get currentPlayerName() { return this._playerNames[`player${this._currentPlayer}`]; }
  public set currentPlayer(value) { this._currentPlayer = value; }
  
  public get playerNames() { return {...this._playerNames}; }
  public setPlayerNames({ player1, player2 }: Partial<PlayerRecord>) {
    if (player1) this._playerNames.player1 = player1;
    if (player2) this._playerNames.player2 = player2;
  }

  public get playerInputs(): PlayerRecord { return {...this._playerInputs}; }
  public setPlayerInputs({ player1, player2 }: Partial<PlayerRecord>) {
    if (player1) this._playerInputs.player1 = player1;
    if (player2) this._playerInputs.player2 = player2;
  }

  public get gameState() { return {...this._gameState}; }
  public get started() { return this._gameState.stage != "starting"; }
  public get gameOver() { return this._gameState.stage == "gameover"; }
  public get winner() { return this._gameState.stage == "gameover" ? this._gameState.winner : null }
  public set gameState(value) { this._gameState = {...value}; }

  public get infoMessage() { return this._infoMessage; }
  public set infoMessage(value) { this._infoMessage = value; }

  public get moves() { return this._moves.slice(); }
  public get lastMove() { return this._moves.findLast(_=>true); }
  public pushMove(...moves: MoveInfo[]) {
    this._moves.push(...moves);
  }

  public getPitIndicesForPlayer(player: PlayerIndex): number[] {
    switch (player) {
      case 1: return player1Pits;
      case 2: return player2Pits;
    }
  }
  public getMancalaIndexForPlayer(player: PlayerIndex): number {
    switch (player) {
      case 1: return player1Mancala;
      case 2: return player2Mancala;
    }
  }
  public getMancalaCountForPlayer(player: PlayerIndex): number {
    return this._board[this.getMancalaIndexForPlayer(player)]!;
  }
  public isOwnPit(player: PlayerIndex, index: number): boolean {
    return this.getPitIndicesForPlayer(player).includes(index);
  }
  public isPlayerPitRowEmpty(player: PlayerIndex): boolean {
    return this.getPitIndicesForPlayer(player).every(i => this._board[i] == 0);
  }
  public determineWinner(): PlayerIndex | null {
    const mancala1 = this.getMancalaCountForPlayer(1);
    const mancala2 = this.getMancalaCountForPlayer(2);
    if (mancala1 > mancala2) return 1;
    if (mancala2 > mancala1) return 2;
    return null;
  }

  public startGame(): boolean {
    console.log("Starting game in engine!")
    if (this._gameState.stage == "gameover") {
      console.log("PSYCHE!")
      return false;
    }
    this._gameState.stage = "ongoing";
    return true;
  }
  public collectRemainingSeeds(): void {
    const reduce = (pitsIndices: number[]): number => pitsIndices.reduce((sum, i) => {
      sum += this._board[i]!;
      this._board[i] = 0;
      return sum;
    }, 0);
    const row1empty = this.isPlayerPitRowEmpty(1);
    const row2empty = this.isPlayerPitRowEmpty(2);
    if (row1empty && !row2empty) {
      const remaining = reduce(player2Pits);
      this._board[player2Mancala]! += remaining;
    }
    if (row2empty && !row1empty) {
      const remaining = reduce(player1Pits);
      this._board[player1Mancala]! += remaining;
    }
  }
  public finishGame(winner: PlayerIndex | "draw"): boolean {
    // The current paradigm would first finish the game and then only set the winner after, which is not ideal for this function.
    // However, since it always sets the winner right after finishing the game, this is fine.
    // For now, this check will be off.
    //if (this._gameState.stage != "ongoing") return false;
    this._gameState = { stage: "gameover", winner };
    return true;
  }
  public resetGame(options?: GameEngineOptions): void {
    this._board = options?.initialBoard ?? INITIAL_BOARD;
    this._playerNames = { ...this._playerNames, ...options?.playerNames };
    this._currentPlayer = options?.startingPlayer ?? (Math.random() < 0.5 ? 1 : 2);
    this._infoMessage = options?.initialInfoMessage ?? this._infoMessage ?? "Insira os nomes e comece a partida.";
    this._playerInputs = { player1: "", player2: "", ...options?.playerInputs };
    this._gameState = { stage: "starting" };
    this._moves = [];
  }
  public checkEndGame(winThreshold?: number): boolean {
    const mancala1 = this.getMancalaCountForPlayer(1);
    const mancala2 = this.getMancalaCountForPlayer(2);
    if (winThreshold) {
      if (mancala1 >= winThreshold && mancala1 > mancala2) {
        this.finishGame(1);
        this._infoMessage = `Vitória instantânea! ${this.playerNames.player1} alcançou ${mancala1} sementes (maioria de 48). Pontuação: ${this.playerNames.player1} ${mancala1} x ${mancala2} ${this.playerNames.player2}.`;
        return true;
      }
      if (mancala2 >= winThreshold && mancala2 > mancala1) {
        this.finishGame(2);
        this._infoMessage = `Vitória instantânea! ${this.playerNames.player2} alcançou ${mancala2} sementes (maioria de 48). Pontuação: ${this.playerNames.player2} ${mancala2} x ${mancala1} ${this.playerNames.player1}.`;
        return true;
      }
      if (mancala1 == winThreshold && mancala2 == winThreshold) {
        this.finishGame("draw");
        this._infoMessage = "Empate! Ambos os jogadores atingiram 24 sementes.";
        return true;
      }
    }

    const player1Empty = this.isPlayerPitRowEmpty(1);
    const player2Empty = this.isPlayerPitRowEmpty(2);
    if (player1Empty || player2Empty) {
      this.collectRemainingSeeds();
      const winner = this.determineWinner() ?? "draw"
      this.finishGame(winner);
      const finalText =
        winner === "draw"
          ? "Empate!"
          : `${this.playerNames[`player${winner}`]} venceu.`;
      this._infoMessage = `${finalText} Pontuação final — ${this.playerNames.player1}: ${this.getMancalaCountForPlayer(1)}, ${this.playerNames.player2}: ${this.getMancalaCountForPlayer(2)}.`;
      return true;
    }
    return false;
  }
}