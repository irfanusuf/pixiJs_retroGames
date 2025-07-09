// src/home/Home.tsx
import { Link } from "react-router-dom";
import "./styles.css";
import { games } from "../gameConfig";



export default function Home() {
  return (
    <div className="home-container">
      <h1 className="title">🎮 Retro Arcade</h1>
      <div className="game-grid">
        {games.map((game) => (
          <Link to={game.path} key={game.path} className="game-card">
            {game.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
