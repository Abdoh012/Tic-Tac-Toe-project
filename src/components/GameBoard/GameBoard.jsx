import "./GameBoard.css";

export default function GameBoard({ onSelectSquare, board }) {
  return (
    <ol id="game-board">
      {/* Loop through rows */}
      {board.map((row, rowInd) => (
        <li key={rowInd}>
          <ol>
            {/* Loop through columns */}
            {row.map((playerSymbol, colInd) => (
              <li key={colInd}>
                <button
                  onClick={() => onSelectSquare(rowInd, colInd)}
                  disabled={playerSymbol !== null} // Disable if already clicked
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
