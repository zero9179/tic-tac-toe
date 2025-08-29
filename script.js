const gameContainer = document.getElementById("game-container");
const displayWinner = document.getElementById("display");
const dashboard = document.getElementById("dashboard");
const circleCount = document.getElementById("circle-count");
const crossCount = document.getElementById("cross-count");

count = 0;
let arr = [0, 1, 2, 3, 4, 5, 6, 7, 8];

const startGame = () => {
  arr.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("divStyle");
    div.dataset.value = item;
    gameContainer.appendChild(div);
    div.addEventListener("click", handleClick);
  });
};
startGame();

let click = true;
let win = false;
let crosswin = 0;
let circlewin = 0;
let lastWin = "";

// All possible winning combinations
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function handleClick(e) {
  const target = e.target;

  // check is targeted div is contain or not
  if (
    target.classList.contains("circle") ||
    target.classList.contains("cross") ||
    win === true
  ) {
    return;
  }

  count++;

  if (click) {
    target.classList.add("circle");
    target.textContent = "O";
    target.dataset.group = "circle";

    click = false;
  } else {
    target.classList.add("cross");
    target.textContent = "X";
    target.dataset.group = "cross";

    click = true;
  }

  //win conditions check
  checkWinner();

  // draw and reset condition
  if (count === 9 && win === false) {
    console.log("draw");
    count = 0;

    setTimeout(() => {
      gameContainer.innerHTML = "";
      count = 0;
      click = true;
      startGame();
    }, 1000);
  }
}

function checkWinner() {
  const cells = [...document.querySelectorAll(".divStyle")];
  winPatterns.forEach((pattern, index) => {
    const [a, b, c] = pattern;

    const cellA = cells[a].dataset.group;
    const cellB = cells[b].dataset.group;
    const cellC = cells[c].dataset.group;

    if (cellA && cellA === cellB && cellB === cellC) {
      console.log("Winner:", cellA);
      displayWinner.textContent =
        (cellA === "circle" ? "Blue" : "Red") + " wins!";
      win = true;

      //set lastWinner
      lastWin = cellA;
      if (cellA === "circle") {
        circlewin += 1;
        circleCount.textContent = circlewin;
      } else {
        crosswin += 1;
        crossCount.textContent = crosswin;
      }

      drawWinningLine(index);

      setTimeout(() => {
        gameContainer.innerHTML = "";
        count = 0;
        // click = true;
        win = false;
        displayWinner.textContent = "Tic-tac-Toe";
        startGame();
      }, 1200);
    }
  });
}
function resetGame() {
  gameContainer.innerHTML = "";
  circleCount.textContent = "";
  crossCount.textContent = "";
  displayWinner.textContent = "Tic-tac-Toe";
  count = 0;
  click = true;
  circlewin = 0;
  crosswin = 0;
  win = false;
  lastWin = ""
  startGame();
}
function refreshGame() {
  gameContainer.innerHTML = "";
  count = 0;
  // click = true;
  if (lastWin === "circle") {
    click = false;
  } else {
    click = true;
  }
  startGame();
}

function drawWinningLine(patternIndex) {
  const line = document.createElement("div");
  line.classList.add("win-line");

  switch (patternIndex) {
    case 0: // row 1
      line.style.top = "16%";
      line.style.left = "0";
      line.style.width = "100%";
      line.style.height = "4px";
      line.style.transformOrigin = "center center";
      break;
    case 1: // row 2
      line.style.top = "50%";
      line.style.left = "0";
      line.style.width = "100%";
      line.style.height = "4px";
      line.style.transformOrigin = "center center";
      break;
    case 2: // row 3
      line.style.top = "83%";
      line.style.left = "0";
      line.style.width = "100%";
      line.style.height = "4px";
      line.style.transformOrigin = "center center";
      break;
    case 3: // col 1
      line.style.left = "16%";
      line.style.top = "0";
      line.style.height = "100%";
      line.style.width = "4px";
      line.style.transformOrigin = "center center";
      break;
    case 4: // col 2
      line.style.left = "50%";
      line.style.top = "0";
      line.style.height = "100%";
      line.style.width = "4px";
      line.style.transformOrigin = "center center";
      break;
    case 5: // col 3
      line.style.left = "83%";
      line.style.top = "0";
      line.style.height = "100%";
      line.style.width = "4px";
      line.style.transformOrigin = "center center";
      break;
    case 6: // diag \
      line.style.top = "50%";
      line.style.left = "50%";
      line.style.width = "130%";
      line.style.height = "4px";
      line.style.transform = "translate(-50%, -50%) rotate(45deg) scale(0)";
      line.style.transformOrigin = "center center";
      break;
    case 7: // diag /
      line.style.top = "50%";
      line.style.left = "50%";
      line.style.width = "130%";
      line.style.height = "4px";
      line.style.transform = "translate(-50%, -50%) rotate(-45deg) scale(0)";
      line.style.transformOrigin = "center center";
      break;
  }

  gameContainer.appendChild(line);

  //  trigger animation on next frame
  requestAnimationFrame(() => {
    if (patternIndex <= 5) {
      // rows and cols
      line.style.transform = "scale(1)";
    } else {
      // diagonals keep rotation + scale
      const rotate = patternIndex === 6 ? "45deg" : "-45deg";
      line.style.transform = `translate(-50%, -50%) rotate(${rotate}) scale(1)`;
    }
  });
}
