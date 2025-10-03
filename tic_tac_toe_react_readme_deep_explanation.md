# Tic-Tac-Toe (React) — README with Code Explanation

## 🚀 How to Run
1. Install packages:
```bash
npm install
```
2. Start the app:
```bash
npm run dev
```
3. Open the link in the terminal (for example `http://localhost:5173`).

---

## 📂 Project Files
```
src/
├─ App.jsx                  # Main file, keeps the game state and logic
├─ winning-combinations.js  # All winning lines
└─ components/
   ├─ GameBoard/            # The 3x3 board
   ├─ Players/              # Player name + X/O
   ├─ GameOver/             # Shows winner/draw
   └─ Log/                  # Shows move history
```

---

## 🧠 Code Explanation

### **App.jsx**
- This is the **main component** of the game.
- It uses `useState` to keep track of:
  - **Players** → object with names `{ X: "Player 1", O: "Player 2" }`
  - **Game Turns** → array of moves like `{ player: "X", square: { row: 0, col: 1 } }`

#### Important Functions
- `deriveActivePlayer(turns)` → checks who plays next.
- `deriveGameBoard(turns)` → builds the 3×3 board from all moves.
- `deriveWinner(board, players)` → checks all winning combinations, returns the winner name if found.
- `handleSelectSquare(row, col)` → runs when you click a square. It saves the move in `gameTurns`.
- `handleRestart()` → clears all moves and restarts the game.
- `handlePlayerNameChange(symbol, newName)` → changes the player name.

#### Render
- Shows 2 **Players** (X and O).
- Shows the **GameBoard**.
- Shows **Log** (history of moves).
- Shows **GameOver** message when game ends.

---

### **winning-combinations.js**
- Simple file with all possible winning lines:
  ```js
  export const WINNING_COMBINATIONS = [
    [ [0,0], [0,1], [0,2] ], // first row
    [ [1,0], [1,1], [1,2] ], // second row
    [ [2,0], [2,1], [2,2] ], // third row
    [ [0,0], [1,0], [2,0] ], // first column
    [ [0,1], [1,1], [2,1] ], // second column
    [ [0,2], [1,2], [2,2] ], // third column
    [ [0,0], [1,1], [2,2] ], // diagonal
    [ [0,2], [1,1], [2,0] ]  // other diagonal
  ];
  ```

---

### **GameBoard.jsx**
- Shows the 3×3 grid of buttons.
- When you click a square, it calls `onSelectSquare(row, col)` from `App.jsx`.
- Squares already taken cannot be clicked again.

---

### **Players.jsx**
- Shows the player’s name and symbol (X or O).
- Has an edit button to change the name.
- Uses `onChangeName(symbol, newName)` from `App.jsx`.

---

### **Log.jsx**
- Shows the history of all moves.
- Example: `Player X → Row 0, Col 2`.

---

### **GameOver.jsx**
- Simple box that appears when the game ends.
- Shows the winner’s name or a draw message.
- Has a **Rematch!** button that calls `onRestart()`.

---

## 🌱 Future Ideas
- Add score counter between games.
- Add undo option.
- Add AI to play vs computer.
- Save names in local storage.

---

## 📖 Useful Links
- React useState: https://react.dev/reference/react/useState  
- React Conditional Rendering: https://react.dev/learn/conditional-rendering  
- React Rendering Lists: https://react.dev/learn/rendering-lists  

