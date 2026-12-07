import type { TargetedSubmitEvent } from "preact";

import type { PlayerIndex } from "@/hooks/useGameEngine";

export type StartupScreenProps = {
  title: string;
  subtitle: string;
  rules: string[];
  playerInputs: Record<`player${PlayerIndex}`, string>;
  handleInputChange: (field: `player${PlayerIndex}`, value: string) => void;
  startGame: () => void;
  idPrefix: string
}

export default function StartupScreen({
  title,
  subtitle,
  rules,
  playerInputs,
  handleInputChange,
  startGame,
  idPrefix,
}: StartupScreenProps) {
  const p1Id = `${idPrefix}-player1`;
  const p2Id = `${idPrefix}-player2`;

  function handleSubmit(e: TargetedSubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    startGame();
  }

  return (
    <div className="startup-screen">
      <form className="startup-card" onSubmit={handleSubmit}>
        <h2>{title}</h2>
        <p className="subtitle">{subtitle}</p>

        <div className="input-group">
          <label htmlFor={p1Id}>Seu nome</label>
          <input
            id={p1Id}
            type="text"
            value={playerInputs.player1}
            placeholder="Jogador 1"
            onInput={(e) => handleInputChange("player1", e.currentTarget.value)}
          />
        </div>
        <div className="input-group">
          <label htmlFor={p2Id}>Nome do adversário</label>
          <input
            id={p2Id}
            type="text"
            value={playerInputs.player2}
            placeholder="Jogador 2"
            onInput={(e) => handleInputChange("player2", e.currentTarget.value)}
          />
        </div>

        <div className="rules-panel">
          <h3>Regras principais</h3>
          <ul className="rules-list">
            {rules.map((rule, idx) => (
              <li key={idx}>{rule}</li>
            ))}
          </ul>
        </div>

        <button type="submit" className="start-button">
          Começar partida
        </button>
      </form>
    </div>
  );
};
