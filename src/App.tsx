import { type ComponentChildren } from "preact";
import { useId, useState } from "preact/hooks";

import MancalaGame from "./MancalaGame";
import OwareGame from "./Oware"; 
// @ts-ignore
import "./App.css";

enum Game {
  Mancala = "mancala",
  Oware = "oware"
};

export function About() {
  const id = useId();
  return (
    <div class="menu-footer">
      <button 
        type="button"
        class="about-button"
        command="show-modal"
        commandFor={id}
      >ℹ Sobre o Mancala</button>
      
      <dialog closedby="closerequest" class="about-panel" id={id}>
        <h3>A Herança do Mancala</h3>
        <p>
          Mancala é mais que um jogo. É uma tradição milenar que atravessa continentes, 
          conectando gerações através da estratégia, matemática e sabedoria ancestral.
        </p>
        <p>
          De origem africana e com variações pelo mundo árabe e asiático, o Mancala 
          representa a arte de cultivar recursos e antecipar movimentos futuros — 
          princípios universais que transcendem o tempo e o espaço.
        </p>
        <p>
          Cada variação oferece uma perspectiva única sobre como pensamos, planejamos 
          e competimos com elegância e respeito.
        </p>
        <button
          type="button"
          class="about-button"
          command="close"
          commandFor={id}
        >✕ Fechar</button>
      </dialog>
    </div>
  )
}

export interface GameOptions {
  title: ComponentChildren;
  region: ComponentChildren;
  description: ComponentChildren;
  cta: ComponentChildren;
  class: string;
  onClick(): void;
}
export interface OptionsProps {
  games: GameOptions[]
}
export function Options({ games }: OptionsProps) {
  return (
    <div class="menu-options">
      {games.map(({ title, region, description, cta, class: className, onClick }) => (
        <button type="button" class={`menu-button ${className}`} onClick={onClick}>
          <span class="btn-title" children={title} />
          <small class="btn-region" children={region}/>
          <p class="btn-description" children={description} />
          <span class="btn-cta" children={cta} />
        </button>
      ))}
    </div>
  )
}

export type MenuProps = {
  games: GameOptions[];
};
export function Menu({ games }: MenuProps) {
  return (
    <div class="menu-container">
      <header class="menu-header">
        <h1 class="menu-title">Jogos de Mancala</h1>
        <p class="menu-tagline">Uma jornada ancestral através de estratégia e sabedoria</p>
      </header>

      <main class="menu-content">
        <p class="menu-intro">
          Bem-vindo ao fascinante mundo do Mancala, um dos jogos de tabuleiro mais antigos da humanidade. 
          Explore diferentes variações deste clássico africano e asiático, cada uma com suas próprias 
          estratégias e encantamentos.
        </p>

        <div class="menu-divider" />
      
        <Options games={games} />
        <About />
      </main>
    </div>
  );
}

export type GameViews = Record<Game, ComponentChildren | (() => ComponentChildren)>;
export interface GameViewOptions {
  games: GameViews;
  selectedGame: Game
}
export function GameView({ games, selectedGame }: GameViewOptions) {
  const game = games[selectedGame];
  return typeof game == "function" ? game() : game;
}

export default function App() {
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const setMancala = () => setActiveGame(Game.Mancala);
  const setOware = () => setActiveGame(Game.Oware);

  const games: GameOptions[] = [
    {
      title: "Kalah",
      region: "Variante Ocidental",
      description: "Estratégia focada em turnos extras e capturas diretas. Perfeito para iniciantes que querem aprender os fundamentos.",
      cta: "Jogar Kalah →",
      class: "kalah-btn",
      onClick: setMancala
    },
    {
      title: "Oware",
      region: "Variante Africana Tradicional",
      description: "Captura em cascata com profundo cálculo estratégico. Desafie sua mente com jogadas complexas e antecipação.",
      cta: "Desafiar Oware →",
      class: "oware-btn",
      onClick: setOware
    }
  ];
  const gameViews: GameViews = {
    [Game.Mancala]: MancalaGame,
    [Game.Oware]: OwareGame
  };

  return (
    <div class="app-shell">
      {!activeGame ? (<Menu games={games} />) : (
        <main class="game-wrapper">
          <button class="back-button" onClick={() => setActiveGame(null)}>
            ← Voltar ao Menu
          </button>
          
          <GameView selectedGame={activeGame} games={gameViews} />
        </main>
      )}
    </div>
  );
};
