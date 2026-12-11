import type { ComponentChildren, JSX, MouseEventHandler } from "preact";

import { player1Pits, player2Pits, player1Mancala, player2Mancala, type BoardState, type PlayerIndex, type MoveInfo } from "@/lib/GameEngine";
import { GhostButtonIcon, HelpButtonIcon, ResetButtonIcon } from "@/img";

export type GameBoardProps = {
  board: BoardState;
  currentPlayer: PlayerIndex;
  playerNames: Record<`player${PlayerIndex}`, string>;
  gameOver: boolean;
  lastMove: MoveInfo;
  gameStatus: string | (() => string);
  infoMessage: string;
  isOwnPit(player: PlayerIndex, index: number): boolean;
  handlePitClick(index: number): void;
  showHelp(): void;
  goToStart(): void;
  resetGame(): void
  resetLabel: ComponentChildren;
  // validPitsSet: Set opcional — quando fornecido, restringe quais casas do jogador atual são clicáveis.
  // Usado pelo Oware para impor a regra de alimentação obrigatória.
  validPitsSet?: Set<number> | null;
};

export function StatusBox({ gameStatus, infoMessage }: Pick<GameBoardProps, "gameStatus" | "infoMessage">) {
  return (
    <div class="status-box" role="status">
      <div>
        <span class="status-label">Status:</span>
        <span class="status-text">{typeof gameStatus == "function" ? gameStatus() : gameStatus}</span>
      </div>
      <div class="info-box" aria-live="polite">
        {infoMessage}
      </div>
    </div>
  );
}
export function BoardBase({ board, currentPlayer, gameOver, handlePitClick, isOwnPit, lastMove, playerNames, validPitsSet }: Pick<GameBoardProps, "playerNames" | "board" | "gameOver" | "isOwnPit" | "validPitsSet" | "lastMove" | "handlePitClick" | "currentPlayer">) {
  function map(player: PlayerIndex, offset: number): (index: number) => JSX.Element {
    return index => {
      const disabled =
        gameOver ||
        !isOwnPit(currentPlayer, index) ||
        board[index]! == 0 ||
        (validPitsSet != undefined && !validPitsSet.has(index));
      const isLast = lastMove.index === index;
      return (
        <button
          key={index}
          class={`pit ${disabled ? "pit-disabled" : ""} ${isLast ? "pit-last-move" : ""}`}
          onClick={() => handlePitClick(index)}
          disabled={disabled}
          aria-label={`Cavidade do Jogador ${player}, casa ${index + offset}, ${board[index]} sementes`}
        >
          <span class="pit-label">{`P${player}-${index + offset}`}</span>
          <span class="pit-seeds">{board[index]}</span>
        </button>
      );
    }
  }
  // Linha do Jogador 1
  const player1pitsJSX = player1Pits.map(map(1, +1));
  // Linha do Jogador 2 - Exibida em ordem reversa (direita para a esquerda)
  const player2pitsJSX = player2Pits.map(map(2, -6)).reverse();
  return (
    <div class="board-base">
      <div class="board-shell">
        {/* Mancala do Jogador 2 (Topo / Esquerda dependendo do layout) */}
        <div class="mancala-pit mancala-large mancala-top">
          <span class="mancala-title">{playerNames.player2}</span>
          <span class="seed-count">{board[player2Mancala]}</span>
        </div>

        <div class="middle-board">
          <div class="pit-row top-row" children={player2pitsJSX} />
          <div class="pit-row bottom-row" children={player1pitsJSX} />
        </div>

        {/* Mancala do Jogador 1 (Base / Direita dependendo do layout) */}
        <div class="mancala-pit mancala-large mancala-bottom">
          <span class="mancala-title">{playerNames["player1"]!}</span>
          <span class="seed-count">{board[player1Mancala]}</span>
        </div>
      </div>
    </div>
  );
}
export type ControlButtonProps = {
  kind: string;
  action: MouseEventHandler<HTMLButtonElement>;
  icon: ComponentChildren | (() => ComponentChildren);
  children?: ComponentChildren;
};
export function ControlButton({ action, children, icon, kind }: ControlButtonProps) {
  return (
    <button class={`${kind}-button`} type="button" onClick={action}>
      <span class="button-icon">
        {typeof icon == "function" ? icon() : icon}
      </span>
      {children}
    </button>
  )
}
export function Controls({ goToStart, resetGame, resetLabel = "Reiniciar jogo", showHelp }: Pick<GameBoardProps, "goToStart" | "resetGame" | "resetLabel" | "showHelp">) {
  return (
    <div class="controls">
      {/* <button class="help-button" type="button" onClick={showHelp}>
        <span class="button-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18">
            <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm.25 14.4a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm1.62-5.6c0 .7-.5 1-1.3 1h-.3v.8h-.95v-.9c.5-.1 1-.3 1.3-.7.3-.4.4-.8.4-1.3 0-.9-.6-1.4-1.4-1.4-.7 0-1.3.3-1.6.8l-.9-.5c.4-.8 1.2-1.3 2.6-1.3 1.4 0 2.5.9 2.5 2.3Z" />
          </svg>
        </span>
        Ajuda
      </button>
      <button class="ghost-button" type="button" onClick={goToStart}>
        <span class="button-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </svg>
        </span>
        Tela inicial
      </button>
      <button class="reset-button" type="button" onClick={resetGame}>
        <span class="button-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18">
            <path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
          </svg>
        </span>
        {resetLabel}
      </button> */}
      <ControlButton kind="help" action={showHelp} icon={HelpButtonIcon}>Ajuda</ControlButton>
      <ControlButton kind="ghost" action={goToStart} icon={GhostButtonIcon}>Tela inicial</ControlButton>
      <ControlButton kind="reset" action={resetGame} icon={ResetButtonIcon} children={resetLabel} />
    </div>
  )
}

export default function GameBoard(props: GameBoardProps) {
  return (
    <>
      <StatusBox {...props} />
      <BoardBase {...props} />
      <Controls {...props} />
    </>
  );
};
