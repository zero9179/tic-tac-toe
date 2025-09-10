# Tic-Tac-Toe Game

This is a simple, responsive **Tic-Tac-Toe** game built using **HTML, CSS, and JavaScript**. The game allows two players to play on the same device, keeps score, and provides visual feedback for wins and draws.

## Features

- 3x3 Tic-Tac-Toe grid
- Two-player gameplay (O and X)
- Scoreboard for both players
- Reset and Refresh buttons
- Winning line animation
- Draw detection with notification
- Visual hover and active effects on cells
- Responsive design for mobile, tablet, and desktop

## How to Play

1. Open `index.html` in a web browser.
2. Player O starts first and clicks on a cell to place their mark.
3. The game automatically switches turns between O and X.
4. If a player aligns three of their marks horizontally, vertically, or diagonally, the game highlights the winning line and announces the winner.
5. In case all cells are filled without a winner, the game declares a draw.
6. Use the **Reset** button to clear the board and reset scores.
7. Use the **Refresh** button to start a new round without resetting scores.

## Files

- `index.html`: Main HTML structure.
- `style.css`: CSS file containing styles and responsive design.
- `script.js`: JavaScript file containing game logic, event handling, and animations.

## Responsive Design

- The grid adjusts its size according to the screen width.
- Font sizes of O and X adjust for smaller screens.
- Designed to be fully playable on mobile devices without layout overflow.

## Game Logic

- Tracks current player and turn alternation.
- Keeps a counter to detect draws.
- Checks for all possible winning combinations.
- Updates player scores automatically.
- Draws a colored line over winning combinations.

## How to Run Locally

1. Clone or download the repository.
2. Ensure all files (`index.html`, `style.css`, `script.js`) are in the same folder.
3. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari).

## Technologies Used

- HTML5 for structure
- CSS3 for styling and responsive design
- JavaScript (ES6) for game logic and DOM manipulation

## Future Enhancements

- Add AI opponent for single-player mode.
- Add sound effects for clicks, wins, and draws.
- Save high scores in local storage.
- Enable drag-and-drop support for placing marks.
- Enhance animations for winning lines.

## Screenshots

![Screenshot](./assets/Screenshot.png)  
*Replace with an actual screenshot if needed.*

## License

This project is open-source and free to use.

