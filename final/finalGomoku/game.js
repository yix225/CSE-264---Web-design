/** Gomoku Game
 * Annie Li     anl226  (12:10 section)
 * Yinuo Xu     yix225  (10:45 section)
 * Jasmine Yu   xiy224  (10:45 section)
 */

const gameBoard = document.getElementById('game-board');
const BOARD_SIZE = 15;
let currentPlayer = 1;
let gameBoard2D = [];
const winMessage = document.getElementById('win-message');
const winText = document.getElementById('win-text');
const restartBtn = document.getElementById('restart-btn');

// Initialize the game board
function initializeBoard() {
  for (let row = 0; row < BOARD_SIZE; row++) {
    gameBoard2D[row] = new Array(BOARD_SIZE).fill(0);
  }

  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.row = row;
      cell.dataset.col = col;
      cell.addEventListener('click', handleCellClick);
      gameBoard.appendChild(cell);
    }
  }
}

// Handle click on a cell 
function handleCellClick(event) {
  const cell = event.target;
  const row = parseInt(cell.dataset.row);
  const col = parseInt(cell.dataset.col);

  if (gameBoard2D[row][col] === 0) {
    gameBoard2D[row][col] = currentPlayer;
    cell.classList.add(`player${currentPlayer}`);
    const hasWon = checkWin(row, col, currentPlayer);
    if (hasWon) {
      showWinMessage(currentPlayer);
    } else {
      currentPlayer = currentPlayer === 1 ? 2 : 1;
    }
  }
}



// Check if a player has won: horizontal, vertical, diagonal
function checkWin(row, col, player) {
  return (
    checkDirection(row, col, player, 0, 1) ||
    checkDirection(row, col, player, 0, -1) ||
    checkDirection(row, col, player, 1, 0) ||
    checkDirection(row, col, player, 1, 1) ||
    checkDirection(row, col, player, 1, -1) ||
    checkDirection(row, col, player, -1, 1) ||
    checkDirection(row, col, player, -1, -1)
  );
}

// Check a given direction for 5 consecutive pieces
function checkDirection(row, col, player, rowStep, colStep) {
  let count = 1;
  let r = row + rowStep;
  let c = col + colStep;

  while (isValidCell(r, c) && gameBoard2D[r][c] === player) {
    count++;
    r += rowStep;
    c += colStep;
  }

  r = row - rowStep;
  c = col - colStep;

  while (isValidCell(r, c) && gameBoard2D[r][c] === player) {
    count++;
    r -= rowStep;
    c -= colStep;
  }

  return count >= 5;
}

// Check if a cell is valid (within the board boundaries)
function isValidCell(row, col) {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

// Show the game board and hide the start button
function startGame() {
  const startGameButton = document.getElementById('start-game');
  gameBoard.style.display = 'grid';
  startGameButton.style.display = 'none';
  winMessage.style.display = 'none';
  initializeBoard();
}

// Reset the game board without recreating cells
function resetBoard() {
  const cells = document.querySelectorAll('.cell');
  cells.forEach((cell) => {
    cell.classList.remove('player1', 'player2');
    cell.removeEventListener('click', handleCellClick);
    cell.parentNode.removeChild(cell); 
  });
  gameBoard2D = []; 
}

// Reset the game
function resetGame() {
  resetBoard(); 
  currentPlayer = 1;
  winMessage.style.display = 'none';
  initializeBoard(); 
}

// Display the win message and restart button
function showWinMessage(winningPlayer) {
  const winText = document.getElementById('win-text');
  winText.textContent = `Player ${winningPlayer} has won! Congratulations!`;//cat gif sourced from: https://images.app.goo.gl/dFGimtMWtArEJqQ88

  const winMessage = document.getElementById('win-message');
  winMessage.style.display = 'block';

  // Play congratulatory music
  const congratsAudio = document.getElementById('congrats-audio');//sound effect sourced from: https://www.youtube.com/watch?v=vpKTLEgrodQ
  congratsAudio.play();
}

// Handle restart button click
function handleRestartClick() {
  resetGame();
}

// Wait for the DOM to be fully loaded before adding the event listeners
document.addEventListener('DOMContentLoaded', function() {
  const startGameButton = document.getElementById('start-game');
  startGameButton.addEventListener('click', startGame);
  restartBtn.addEventListener('click', handleRestartClick); 
});
