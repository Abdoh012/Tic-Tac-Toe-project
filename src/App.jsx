import { useState } from "react";
import { WINNING_COMBINATIONS } from "./winning-combinations.js";
import GameBoard from "./components/GameBoard/GameBoard.jsx";
import Player from "./components/Player/Player.jsx";
import GameOver from "./components/GameOver/GameOver.jsx";
import Log from "./components/Log/Log";

// Default player names
const PLAYERS = {
  X: "Player 1",
  O: "Player 2",
};

// Starting empty game board (3x3 grid)
const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

// Function to know whose turn it is
function deriveActivePlayer(gameTurns) {
  let currentPlayer = "X";
  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    currentPlayer = "O";
  }
  return currentPlayer;
}

// Function to check if there is a winner
function deriveWinner(gameBoard, players) {
  let winner;
  for (const combination of WINNING_COMBINATIONS) {
    const firstSquare = gameBoard[combination[0].row][combination[0].column];
    const secondSquare = gameBoard[combination[1].row][combination[1].column];
    const thirdSquare = gameBoard[combination[2].row][combination[2].column];

    if (
      firstSquare &&
      firstSquare === secondSquare &&
      firstSquare === thirdSquare
    ) {
      winner = players[firstSquare]; // Winner is Player 1 or Player 2
    }
  }
  return winner;
}

// Function to rebuild game board from turns
function deriveGameBoard(gameTurns) {
  const gameBoard = initialGameBoard.map((row) => [...row]);
  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  }
  return gameBoard;
}

function App() {
  const [players, setPlayers] = useState(PLAYERS);
  const [gameTurns, setGameTurns] = useState([]); // List of all moves

  const activePlayer = deriveActivePlayer(gameTurns); // Who plays now
  const gameBoard = deriveGameBoard(gameTurns); // Current board
  const winner = deriveWinner(gameBoard, players); // Check winner
  const hasDraw = gameTurns.length === 9 && !winner; // If board is full but no winner

  // Handle when user clicks a square
  function handleSelectSquare(rowInd, colInd) {
    setGameTurns((prevTurns) => {
      const currentPlayer = deriveActivePlayer(prevTurns);
      const updatedTurns = [
        { square: { row: rowInd, col: colInd }, player: currentPlayer },
        ...prevTurns,
      ];
      return updatedTurns;
    });
  }

  // Restart the game
  function handleRestart() {
    setGameTurns([]);
  }

  // Handle changing player names
  function handlePlayerNameChange(symbol, newName) {
    setPlayers((prevPlayers) => {
      return {
        ...prevPlayers,
        [symbol]: newName,
      };
    });
  }

  return (
    <main>
      <div id="game-container">
        {/* Player section */}
        <ol id="players" className="highlight-player">
          <Player
            initialName="Player 1"
            symbol="X"
            isActive={activePlayer === "X"}
            onChangeName={handlePlayerNameChange}
          />
          <Player
            initialName="Player 2"
            symbol="O"
            isActive={activePlayer === "O"}
            onChangeName={handlePlayerNameChange}
          />
        </ol>

        {/* Show GameOver if winner or draw */}
        {(winner || hasDraw) && (
          <GameOver winner={winner} onRestart={handleRestart} />
        )}

        {/* Game board */}
        <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard} />
      </div>

      {/* Log of all moves */}
      <Log turns={gameTurns} />
    </main>
  );
}

export default App;
