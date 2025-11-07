// Constants
const boardSize = 15;
const tileSize = 40;
const canvas = document.getElementById('gomoku-board');
const ctx = canvas.getContext('2d');
let currentPlayer = 1;
let grid = [];
// Load stone images
const blackStoneImg = new Image();
blackStoneImg.src = '../img/black.PNG';

const whiteStoneImg = new Image();
whiteStoneImg.src = '../img/white.PNG';

// Function to initialize the game
function initializeGame() {
    // Create empty grid
    for (let i = 0; i < boardSize; i++) {
        grid[i] = [];
        for (let j = 0; j < boardSize; j++) {
            grid[i][j] = 0;
        }
    }
    drawBoard();
    canvas.addEventListener('click', handleCellClick);
}

// Function to draw the game board
function drawBoard() {
    // Fill the canvas with brown color
    ctx.fillStyle = 'grey';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'black'; // Set the color of the grid lines
    ctx.lineWidth = 1; // Set the width of the grid lines
    for (let i = 0; i <= boardSize; i++) {
        ctx.beginPath();
        ctx.moveTo(i * tileSize, 0);
        ctx.lineTo(i * tileSize, tileSize * boardSize);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(0, i * tileSize);
        ctx.lineTo(tileSize * boardSize, i * tileSize);
        ctx.stroke();
    }
}

// Function to handle cell click
function handleCellClick(event) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const col = Math.floor(mouseX / tileSize);
    const row = Math.floor(mouseY / tileSize);

    if (grid[row][col] === 0) {
        grid[row][col] = currentPlayer;
        drawStone(row, col, currentPlayer);
        if (checkWin(row, col, currentPlayer)) {
            alert(`Player ${currentPlayer} wins!`);
            resetGame();
            return;
        }
        currentPlayer = currentPlayer === 1 ? 2 : 1;
    }
}

// Function to draw stone on the board using images
function drawStone(row, col, player) {
    const stoneImg = player === 1 ? blackStoneImg : whiteStoneImg;
    // Calculate the center point of the intersection
    const centerX = (col + 1) * tileSize;
    const centerY = (row + 1) * tileSize;
    // Draw the stone at the center of the intersection
    ctx.drawImage(stoneImg, centerX - tileSize / 2, centerY - tileSize / 2, tileSize, tileSize);
}


// Function to check for win
function checkWin(row, col, player) {
    const directions = [[1, 0], [0, 1], [1, 1], [1, -1]];
    for (const [dx, dy] of directions) {
        let count = 1;
        for (let i = 1; i < 5; i++) {
            const newRow = row + dx * i;
            const newCol = col + dy * i;
            if (newRow < 0 || newRow >= boardSize || newCol < 0 || newCol >= boardSize || grid[newRow][newCol] !== player) break;
            count++;
        }
        for (let i = 1; i < 5; i++) {
            const newRow = row - dx * i;
            const newCol = col - dy * i;
            if (newRow < 0 || newRow >= boardSize || newCol < 0 || newCol >= boardSize || grid[newRow][newCol] !== player) break;
            count++;
        }
        if (count >= 5) return true;
    }
    return false;
}

// Function to reset the game
function resetGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    initializeGame();
}

// Start the game
initializeGame();
