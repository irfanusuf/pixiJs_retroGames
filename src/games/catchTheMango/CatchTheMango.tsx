import { useEffect, useRef, useState } from "react";
import mangoImg from "../../assets/react.svg"; // Add a mango image in public or src/assets
import "./styles.css";

const WIDTH = 400;
const HEIGHT = 600;

export default function CatchTheMango() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<"idle" | "playing" | "gameover">(
    "idle"
  );
  const [highScore, setHighScore] = useState<number>(0);
  const [score, setScore] = useState<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const mangoImage = new Image();
    mangoImage.src = mangoImg;

    let basketX = 150;
    let mangoY = 0;
    let mangoX = Math.random() * (WIDTH - 30);
    let velocity = 4;
    let lives = 3;
    let animationFrame: number;

    const draw = () => {
      ctx.clearRect(0, 0, WIDTH, HEIGHT);

      // mango
      ctx.drawImage(mangoImage, mangoX, mangoY, 30, 30);

      // basket
      ctx.fillStyle = "brown";
      ctx.fillRect(basketX, HEIGHT - 50, 80, 20);

      // text
      ctx.fillStyle = "black";
      ctx.font = "20px Arial";
      ctx.fillText(`Score: ${score}`, 10, 30);
      ctx.fillText(`Lives: ${lives}`, 10, 60);
      ctx.fillText(`High: ${highScore}`, WIDTH - 120, 30);
    };

    const update = () => {
      mangoY += velocity;

      if (
        mangoY >= HEIGHT - 50 &&
        mangoX >= basketX &&
        mangoX <= basketX + 80
      ) {
        setScore((prev) => prev + 1);
        mangoY = 0;
        mangoX = Math.random() * (WIDTH - 30);
        playCatchSound();
      }

      if (mangoY > HEIGHT) {
        lives--;
        mangoY = 0;
        mangoX = Math.random() * (WIDTH - 30);
      }

      if (lives <= 0) {
        cancelAnimationFrame(animationFrame);
        setGameState("gameover");
        setHighScore((prev) => Math.max(prev, score));
        localStorage.setItem(
          "highScore",
          JSON.stringify(Math.max(highScore, score))
        );
      }
    };

    const loop = () => {
      update();
      draw();
      animationFrame = requestAnimationFrame(loop);
    };

    if (gameState === "playing") {
      lives = 3;
      setScore(0);
      loop();
    }

    const move = (e: KeyboardEvent) => {
      if (gameState !== "playing") return;
      if (e.key === "ArrowLeft") basketX -= 20;
      if (e.key === "ArrowRight") basketX += 20;
      if (basketX < 0) basketX = 0;
      if (basketX > WIDTH - 80) basketX = WIDTH - 80;
    };

    window.addEventListener("keydown", move);
    return () => {
      window.removeEventListener("keydown", move);
      cancelAnimationFrame(animationFrame);
    };
  }, [gameState]);

  useEffect(() => {
    const saved = localStorage.getItem("highScore");
    if (saved) setHighScore(JSON.parse(saved));
  }, []);

  const playCatchSound = () => {
    const audio = new Audio("/catch.mp3"); // Add sound file in public
    audio.play();
  };

  const handleStart = () => {
    setGameState("playing");
    setScore(0);
  };

  return (
    <div>
      <div>
        <h2>Catch the Mango 🍋</h2>

        {gameState === "idle" && (
          <button onClick={handleStart} className="btn">
            Start Game
          </button>
        )}
        {gameState === "gameover" && (
          <div>
            <h3>Game Over! Score: {score}</h3>
            <button onClick={handleStart} className="btn">
              Restart
            </button>
          </div>
        )}
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          style={{ border: "2px solid black", marginTop: 20 }}
        />
      </div>
    </div>
  );
}
