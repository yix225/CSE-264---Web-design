


// Constants
const tileSize = 40;
const rows = 8;
const cols = 10;
const fruitNames = ['appleGreen', 'appleRed', 'cherry', 'grape', 'orange', 'strawberry', 'watermelon'];
const pointsPerTile = 10;
const winScore = 200;

let isDragging = false;
let startX = 0;
let startY = 0;
let lastDropX = 0;
let lastDropY = 0;
let matchedFruits = [];
let moveCount = 0; // Track the number of moves

const playerScores = [];
// Initialize grid and fill with random fruits
let grid = [];
for (let i = 0; i < rows; i++) {
  const row = [];
  for (let j = 0; j < cols; j++) {
    const randomIndex = Math.floor(Math.random() * fruitNames.length);
    row.push(randomIndex); // No need to add 1 here
  }
  grid.push(row);
}

// Pre-load images
const fruitImages = [];
const promises = fruitNames.map(name => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${name}`));
    img.src = `../images/${name}.png`;
  });
});

Promise.all(promises)
  .then(images => {
    fruitImages.push(...images);
    drawGrid(); // Draw grid after images are loaded
  })
  .catch(error => {
    console.error(error);
  });

// Initialize canvas and context
const canvas = document.getElementById('fruit-grid');
const ctx = canvas.getContext('2d');

// Function to draw grid
function drawGrid() {
  // ctx.clearRect(0, 0, canvas.width, canvas.height);
  // for (let y = 0; y < rows; y++) {
  //   for (let x = 0; x < cols; x++) {
  //     const fruitIndex = grid[y][x]-1;
  //     if (fruitIndex !== -1) { // Change the condition to check for -1 instead of 0
  //       const img = fruitImages[fruitIndex];
  //       ctx.drawImage(img, x * tileSize, y * tileSize, tileSize, tileSize);
  //     }
  //   }
  // }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const fruitIndex = grid[y][x]-1;
      if (fruitIndex !== -1) { // Change the condition to check for -1 instead of 0
        const img = fruitImages[fruitIndex];
        ctx.drawImage(img, x * tileSize, y * tileSize, tileSize, tileSize);
      }
    }
  }
}

// Function to get grid indices from mouse coordinates
function getGridIndices(mouseX, mouseY) {
  const gridX = Math.floor(mouseX / tileSize);
  const gridY = Math.floor(mouseY / tileSize);
  return { x: gridX, y: gridY };
}

// Event listener for mouse down
canvas.addEventListener('mousedown', (event) => {
  if (isDragging) return; // Return if already dragging
  const { offsetX, offsetY } = event;
  const { x, y } = getGridIndices(offsetX, offsetY);
  if (!isValidCell(x, y)) return; // Return if clicked outside the grid
  if (grid[y][x] === -1) return; // Return if clicked on an empty cell
  startX = x;
  startY = y;
  isDragging = true;
});

// Event listener for mouse move
canvas.addEventListener('mousemove', (event) => {
  if (!isDragging) return;
  const { offsetX, offsetY } = event;
  drawGrid();
  const img = fruitImages[grid[startY][startX]];
  ctx.drawImage(img, offsetX - tileSize / 2, offsetY - tileSize / 2, tileSize, tileSize);
});

// Event listener for mouse up
// Event listener for mouse up
canvas.addEventListener('mouseup', (event) => {
  if (!isDragging) return;
  isDragging = false;
  const { offsetX, offsetY } = event;
  const { x: dropX, y: dropY } = getGridIndices(offsetX, offsetY);
  const { x: draggedX, y: draggedY } = getGridIndices(startX * tileSize, startY * tileSize);
  const isAdjacent = Math.abs(dropX - draggedX) <= 1 && Math.abs(dropY - draggedY) <= 1;

  // Check if the drop position is valid
  if (!isValidCell(dropX, dropY) || grid[dropY][dropX] === -1) return;


  // Swap fruits if the drop position is adjacent
  if (isAdjacent) {
    swapFruits(draggedX, draggedY, dropX, dropY);
    // drawGrid();
    checkMatchesAndUpdate(); // Check for matches after swapping
    // updateScores(); // Update scores after matching
  }
});


// Function to swap fruits in the grid
function swapFruits(x1, y1, x2, y2) {
  const temp = grid[y1][x1];
  grid[y1][x1] = grid[y2][x2];
  grid[y2][x2] = temp;
  lastDropX = x2;
  lastDropY = y2;
  // Send swap data to the server
  const swapData = {
    id: getUserId(),
    image1Col: x1,
    image1Row: y1,
    image2Col: x2,
    image2Row: y2
  };
  socket.emit('imageswap', swapData);
}

// Function to check for matches in the grid
function checkMatches(x, y, fruit) {
  const matches = [{ x, y }];
  checkDirection(x, y, fruit, 1, 0, matches); // Right
  checkDirection(x, y, fruit, -1, 0, matches); // Left
  checkDirection(x, y, fruit, 0, 1, matches); // Down
  checkDirection(x, y, fruit, 0, -1, matches); // Up
  return matches;
}

// Function to check for matches in a given direction
function checkDirection(x, y, fruit, dx, dy, matches) {
  const newX = x + dx;
  const newY = y + dy;
  if (isValidCell(newX, newY) && grid[newY][newX] === fruit) {
    matches.push({ x: newX, y: newY });
    checkDirection(newX, newY, fruit, dx, dy, matches); // Continue in the same direction
  }
}

// Function to check if a cell is within the grid boundaries
function isValidCell(x, y) {
  return x >= 0 && x < cols && y >= 0 && y < rows;
}

// Function to replace matched fruits with random adjacent ones
function replaceFruits(matches) {
  // Iterate through each match
  for (const { x, y } of matches) {
    grid[y][x] = Math.floor(Math.random() * fruitNames.length); // Assign a new random fruit index
  }
}

// Function to check for matches and update the grid
function checkMatchesAndUpdate() {
  matchedFruits = [];
  let isMatched = false;
  // Check horizontal matches
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols - 2; x++) {
      const fruit = grid[y][x];
      if (fruit !== -1 && fruit === grid[y][x + 1] && fruit === grid[y][x + 2]) {
        matchedFruits.push({ x: x, y: y });
        matchedFruits.push({ x: x + 1, y: y });
        matchedFruits.push({ x: x + 2, y: y });
        isMatched = true;
      }
    }
  }

  // Check vertical matches
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows - 2; y++) {
      const fruit = grid[y][x];
      if (fruit !== -1 && fruit === grid[y + 1][x] && fruit === grid[y + 2][x]) {
        matchedFruits.push({ x: x, y: y });
        matchedFruits.push({ x: x, y: y + 1 });
        matchedFruits.push({ x: x, y: y + 2 });
        isMatched = true;
      }
    }
  }


  if (isMatched) {

    // Replace matched fruits with random ones
    replaceFruits(matchedFruits);
    drawGrid();

  }else{
    // // If no matches were found, swap the fruits back
    // swapFruits(lastDropX, lastDropY, startX, startY);
    drawGrid();

  }
}

// Function to update player scores based on matches
function updateScores() {
  let scoreToAdd = 0;
  const uniqueMatchedFruits = Array.from(new Set(matchedFruits.map(({ x, y }) => grid[y][x])));
  // console.log(uniqueMatchedFruits.length);
  // scoreToAdd = uniqueMatchedFruits.length * pointsPerTile;

  // const loggedUserId = getUserId();
  // // const loggedUserId = playerId;
  // // console.log('Logged user id: ', loggedUserId);

  // const loggedInPlayer = playerScores.find(player => player.id === loggedUserId);
  // if (!loggedInPlayer) {
  //   console.error('Player not found');
  //   return; 
  // }
  // loggedInPlayer.score += scoreToAdd;

  // if (loggedInPlayer.score >= winScore) {
  //   console.log(`${loggedInPlayer.name} wins with a score of ${loggedInPlayer.score}!`);
  
  // }
  
  for (const player of playerScores) {
    player.score += scoreToAdd;
    if (player.score >= winScore) {
      console.log(`${player.name} wins with a score of ${player.score}!`);
      // Implement any game over logic here
      break; // Exit loop if a player has won
    }
  }
  // displayPlayersList(playerScores);
  displayScore(playerScores);

}



// // // Function to generate unique player ID
// function generateUniqueId() {
//   return Math.random().toString(36).substr(2, 9);
// }
let playerId = ' ';
let filteredusername = ' ';
playerId = getUserId();
// Function to filter and sanitize username
function filterUsername(username) {
  // Remove any HTML tags from the username
  const sanitizedUsername = username.replace(/<[^>]*>?/gm, '');
  // Trim and truncate the username if it's too long
  const truncatedUsername = sanitizedUsername.substring(0, 20).trim();
  return truncatedUsername;
}
const socket = io.connect('http://triton.cse.lehigh.edu:3000');
console.log('Connected to server');

// Send 


//Login 
document.getElementById('login-form').addEventListener('submit', function(event) {
  event.preventDefault();
  const username = document.getElementById('username-input').value;
  socket.emit('login', username);
  document.getElementById('message-input').value = '';
});

//Chat send
document.getElementById('chat-form').addEventListener('submit', function(event) {
  event.preventDefault();
  const message = document.getElementById('message-input').value.trim();
  console.log('Sending chat message: ', playerId, message);

  socket.emit('chatsend', { id: playerId, message: message }); // Include username
  document.getElementById('message-input').value = ''; // Clear the message input field after sending
});

// // Image swap
// socket.on('imageswap', function(data) {
//   console.log('Image swap received: ', data);
//   // Handle image swap here

//   const { image1Col, image1Row, image2Col, image2Row } = data;
//   // Swap the images in the grid
//   swapFruits(image1Col, image1Row, image2Col, image2Row);
// });

socket.on("debug",(mess)=>console.log(mess));
//Recieve 

// Login response
socket.on('loginresponse', function(data) {
  console.log('Login response: ', data);
  playerId = data.id;
  filteredusername = data.filteredusername;
  // const existingPlayer = data.filteredusername;
  // console.log('Existing player: ', existingPlayer);
  // console.log('Player id: ', data.id);
  // if(!existingPlayer) {
  //   playerScores.push({ id: data.id, name: data.filteredusername, score: 0 });
  // }

  const player = { name: filteredusername, score: 0 }; 
  playerScores.push(player); 
  saveUserId(data.id);

  // document.getElementById('login-form').style.display = 'none';
  document.getElementById('username-input').value;
});



// Socket event handlers
socket.on('chatbroadcast', function(data) {
  console.log('Chat broadcast: ', data);
  displayChat(data);
});




socket.on('gridupdate', function(gridData) {
  console.log('Grid update: ', gridData);
  grid = gridData;
  displayGrid(grid);
});

socket.on('playerslistupdate', function(data) {
  console.log('Player list update: ', data);
  // displayPlayersList(data);

  displayScore(data);
});

function displayGrid(grid) {
  // ctx.fillStyle = 'white';
  // ctx.fillRect(0, 0, canvas.width, canvas.height);  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const fruitIndex = grid[y][x]-1;
      if (fruitIndex !== -1) { // Change the condition to check for -1 instead of 0
        const img = fruitImages[fruitIndex];
        ctx.drawImage(img, x * tileSize, y * tileSize, tileSize, tileSize);
      }
    }
  }
}

function displayScore(scoreData){
  const scoreElement = document.getElementById('player-list').querySelector('tbody');
  // Clear previous score data if needed
  
  scoreElement.innerHTML = '';

  // Loop through the score data and create rows for each player
  scoreData.forEach(player => {
    const row = document.createElement('tr');
    console.log(player.name);
    row.innerHTML = `
      <td>${player.name}</td>
      <td>${player.score}</td>
    `;
    scoreElement.appendChild(row);
  });
}

function displayChat(data) {
  const chatMessages = document.getElementById('chat-messages');
  const message = document.createElement('div');
  message.textContent = data;
  console.log('Chat message: ', data);
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;

}

function displayPlayersList(playersData) {
  playerScores.length = 0; // Clear existing player scores
  for (const playerData of playersData) {
    const player = {name: playerData.name, score: playerData.score };
    playerScores.push(player);
  }
  // Call displayPlayerList to update the UI
  displayPlayerListUI();
  // displayScore(playerScores);
}

function displayPlayerListUI() {
  const tbody = document.getElementById('player-list').querySelector('tbody'); // Update to match tbody ID
  tbody.innerHTML = '';
  for (const player of playerScores) {
    const row = `<tr><td>${player.name}</td><td>${player.score}</td></tr>`;
    tbody.innerHTML += row;
  }
}

// Function to save user id using localStorage
function saveUserId(userId) {
  localStorage.setItem('userId', userId);
}

// Function to get user id using localStorage
function getUserId() {
  // console.log(localStorage.getItem('userId'));
  return localStorage.getItem('userId');
}

// Function to get username by user id
function getUsernameById(userId) {
  const existingPlayer = playerScores.find(player => player.id === userId);
  return existingPlayer ? existingPlayer.name : null;
}
