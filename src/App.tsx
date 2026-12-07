import { type ComponentChildren } from "preact";
import { useRef, useState } from "preact/hooks";

import MancalaGame from "./MancalaGame";
import OwareGame from "./Oware"; 
// @ts-ignore
import "./App.css";

enum Game {
  Mancala = "mancala",
  Oware = "oware"
};

export function About() {
  const dialog = useRef<HTMLDialogElement>(undefined!);
  function showAbout() {
    dialog.current.showModal();
  }
  function closeAbout() {
    dialog.current.close();
  }
  return (
    <div className="menu-footer">
      <button 
        type="button"
        className="about-button" 
        onClick={() => showAbout()}
      >ℹ Sobre o Mancala</button>
      
      <dialog ref={dialog} closedby="closerequest" className="about-panel">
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
        <button type="button" className="about-button" onClick={() => closeAbout()}>✕ Fechar</button>
      </dialog>
    </div>
  )
}

export interface OptionsProps {
  games: GameOptions[]
}
export function Options({ games }: OptionsProps) {
  return (
    <div className="menu-options">
      {games.map(({ title, region, description, cta, className, onClick }) => (
        <button type="button" className={`menu-button ${className}`} onClick={onClick}>
          <span className="btn-title" children={title} />
          <small className="btn-region" children={region}/>
          <p className="btn-description" children={description} />
          <span className="btn-cta" children={cta} />
        </button>
      ))}
    </div>
  )
}

export interface GameOptions {
  title: ComponentChildren;
  region: ComponentChildren;
  description: ComponentChildren;
  cta: ComponentChildren;
  className: string;
  onClick(): void;
}

export type MenuProps = {
  games: GameOptions[];
};
export function Menu({ games }: MenuProps) {
  return (
    <div className="menu-container">
      <div className="menu-header">
        <h1 className="menu-title">Jogos de Mancala</h1>
        <p className="menu-tagline">Uma jornada ancestral através de estratégia e sabedoria</p>
      </div>

      <div className="menu-content">
        <p className="menu-intro">
          Bem-vindo ao fascinante mundo do Mancala, um dos jogos de tabuleiro mais antigos da humanidade. 
          Explore diferentes variações deste clássico africano e asiático, cada uma com suas próprias 
          estratégias e encantamentos.
        </p>

        <div className="menu-divider" />
      
        <Options games={games} />

        <About />
      </div>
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
      className: "kalah-btn",
      onClick: setMancala
    },
    {
      title: "Oware",
      region: "Variante Africana Tradicional",
      description: "Captura em cascata com profundo cálculo estratégico. Desafie sua mente com jogadas complexas e antecipação.",
      cta: "Desafiar Oware →",
      className: "oware-btn",
      onClick: setOware
    }
  ];
  const gameViews: GameViews = {
    [Game.Mancala]: MancalaGame,
    [Game.Oware]: OwareGame
  };

  return (
    <div className="app-shell">
      {!activeGame ? (<Menu games={games} />) : (
        <div className="game-wrapper">
          <button className="back-button" onClick={() => setActiveGame(null)}>
            ← Voltar ao Menu
          </button>
          
          <GameView selectedGame={activeGame} games={gameViews} />
        </div>
      )}
    </div>
  );
};
