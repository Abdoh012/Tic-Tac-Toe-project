import "./GameOver.css";

export default function GameOver({ winner, onRestart }) {
  return (
    <div id="game-over">
      <h2>Game Over!</h2>
      {/* Show winner or draw */}
      {winner && <p>{winner} wins!</p>}
      {!winner && <p>It&apos;s a draw!</p>}

      {/* Restart button */}
      <p>
        <button onClick={onRestart}>Rematch!</button>
      </p>
    </div>
  );
}
