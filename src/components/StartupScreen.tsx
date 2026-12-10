import type { RenderableProps, TargetedInputEvent, TargetedSubmitEvent } from "preact";

import type { PlayerIndex } from "@/lib/GameEngine";

export type StartupScreenProps = {
  title: string;
  subtitle: string;
  rules: string[];
  playerInputs: Record<`player${PlayerIndex}`, string>;
  handleInputChange: (field: `player${PlayerIndex}`, value: string) => void;
  startGame: () => void;
  idPrefix: string
};

function InputGroup({
  children,
  player,
  playerInputs,
  handleInputChange,
  idPrefix,
  ...props
}: RenderableProps<
  Pick<StartupScreenProps, "playerInputs" | "handleInputChange" | "idPrefix"> & { player: PlayerIndex },
  HTMLDivElement
>) {
  const id = `${idPrefix}-player${player}`;
  function onInput({ currentTarget: { value } }: TargetedInputEvent<HTMLInputElement>) {
    handleInputChange(`player${player}`, value);
  }
  return (
    <div className="input-group" {...props}>
      <label for={id}>{children}</label>
      <input
        type="text"
        id={id}
        value={playerInputs[`player${player}`]}
        placeholder={`Jogador ${player}`}
        onInput={onInput}
      />
    </div>
  );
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
  function handleSubmit(e: TargetedSubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    startGame();
  }

  return (
    <div className="startup-screen">
      <form className="startup-card" onSubmit={handleSubmit}>
        <h2>{title}</h2>
        <p className="subtitle">{subtitle}</p>

        <InputGroup
          player={1}
          playerInputs={playerInputs}
          handleInputChange={handleInputChange}
          idPrefix={idPrefix}
        >
          Seu nome
        </InputGroup>
        <InputGroup
          player={2}
          playerInputs={playerInputs}
          handleInputChange={handleInputChange}
          idPrefix={idPrefix}
        >
          Nome do adversário
        </InputGroup>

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
