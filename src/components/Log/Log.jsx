import "./Log.css";

export default function Log({
  turns, // list of moves (each move has player + square)
}) {
  return (
    // Ordered list for moves log
    <ol id="log">
      {turns.map((turn, ind) => (
        // Each move shown as list item
        <li key={ind}>
          {/* Show player and the row/col of the selected square */}
          {turn.player} selected {turn.square.row},{turn.square.col}
        </li>
      ))}
    </ol>
  );
}
