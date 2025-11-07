

// const HOST = window.location.host;
// const SERVER = "http://" + HOST;
// const PORT = 80;
// var Socket = 0;

// // Constants
// const tileSize = 40;
// const rows = 10;
// const cols = 10;
// const fruitNames = ['appleGreen', 'appleRed', 'cherry', 'grape', 'orange', 'strawberry', 'watermelon'];

// // Initialize grid and fill with random fruits
// let grid = [];
// for (let i = 0; i < rows; i++) {
//   const row = [];
//   for (let j = 0; j < cols; j++) {
//     const randomIndex = Math.floor(Math.random() * fruitNames.length);
//     row.push(randomIndex + 1); // Add 1 to avoid 0 index (for empty cell)
//   }
//   grid.push(row);
// }

// // Pre-load images
// const fruitImages = [];
// const promises = fruitNames.map(name => {
//   return new Promise((resolve, reject) => {
//     const img = new Image();
//     img.onload = () => resolve(img);
//     img.onerror = () => reject(new Error(`Failed to load image: ${name}`));
//     img.src = `../images/${name}.png`;
//   });
// });

// Promise.all(promises)
//   .then(images => {
//     fruitImages.push(...images);
//     drawGrid(); // Draw grid after images are loaded
//   })
//   .catch(error => {
//     console.error(error);
//   });

// // Initialize canvas and context
// const canvas = document.getElementById('fruit-grid');
// const ctx = canvas.getContext('2d');

// // Variables for dragging
// let startX = 0;
// let startY = 0;
// let isDragging = false;

// // Function to draw grid
// function drawGrid() {
//   ctx.clearRect(0, 0, canvas.width, canvas.height);
//   for (let y = 0; y < rows; y++) {
//     for (let x = 0; x < cols; x++) {
//       const fruitIndex = grid[y][x];
//       if (fruitIndex !== 0) {
//         const img = fruitImages[fruitIndex - 1];
//         ctx.drawImage(img, x * tileSize, y * tileSize, tileSize, tileSize);
//       }
//     }
//   }
// }

// // Function to get grid indices from mouse coordinates
// function getGridIndices(mouseX, mouseY) {
//   const gridX = Math.floor(mouseX / tileSize);
//   const gridY = Math.floor(mouseY / tileSize);
//   return { x: gridX, y: gridY };
// }

// // Event listener for mouse down
// canvas.addEventListener('mousedown', (event) => {
//   const { offsetX, offsetY } = event;
//   const { x, y } = getGridIndices(offsetX, offsetY);
//   startX = x;
//   startY = y;
//   isDragging = true;
// });

// // Event listener for mouse move
// canvas.addEventListener('mousemove', (event) => {
//   if (!isDragging) return;
//   const { offsetX, offsetY } = event;
//   const { x, y } = getGridIndices(offsetX, offsetY);
//   if (x !== startX || y !== startY) {
//     swapFruits(startX, startY, x, y);
//     startX = x;
//     startY = y;
//     drawGrid();
//   }
// });

// // Event listener for mouse up
// canvas.addEventListener('mouseup', () => {
//   isDragging = false;
// });

// // Function to swap fruits in the grid
// function swapFruits(x1, y1, x2, y2) {
//   const temp = grid[y1][x1];
//   grid[y1][x1] = grid[y2][x2];
//   grid[y2][x2] = temp;
//   checkMatchesAndUpdate();
// }

// // Function to check for matches horizontally and vertically
// function checkMatchesAndUpdate() {
//   let matchedFruits = [];

//   // Check horizontal matches
//   for (let y = 0; y < rows; y++) {
//     for (let x = 0; x < cols - 2; x++) {
//       const fruit = grid[y][x];
//       if (fruit !== 0 && fruit === grid[y][x + 1] && fruit === grid[y][x + 2]) {
//         matchedFruits.push({ x: x, y: y });
//         matchedFruits.push({ x: x + 1, y: y });
//         matchedFruits.push({ x: x + 2, y: y });
//       }
//     }
//   }

//   // Check vertical matches
//   for (let x = 0; x < cols; x++) {
//     for (let y = 0; y < rows - 2; y++) {
//       const fruit = grid[y][x];
//       if (fruit !== 0 && fruit === grid[y + 1][x] && fruit === grid[y + 2][x]) {
//         matchedFruits.push({ x: x, y: y });
//         matchedFruits.push({ x: x, y: y + 1 });
//         matchedFruits.push({ x: x, y: y + 2 });
//       }
//     }
//   }

//   if (matchedFruits.length > 0) {
//     // Replace matched fruits with random fruits
//     matchedFruits.forEach(({ x, y }) => {
//       const randomIndex = Math.floor(Math.random() * fruitNames.length);
//       grid[y][x] = randomIndex + 1;
//     });

//     // Calculate score and update player list
//     const scoreToAdd = matchedFruits.length * 10;
//     updatePlayerScore(scoreToAdd);

//     // Redraw grid and player list
//     drawGrid();
//     displayPlayerList(players);
//   }
// }

// // Example player list
// const players = [
//   { name: 'Player 1', score: 0 },
//   { name: 'Player 2', score: 0 },
//   { name: 'Player 3', score: 0 },
//   { name: 'Player 4', score: 0 },
//   { name: 'Player 5', score: 0 }

//   ];

// // Function to update player score
// function updatePlayerScore(scoreToAdd) {
//   // Assuming current player's score is updated
//   players[0].score += scoreToAdd;
// }

// // Function to display player list
// function displayPlayerList(plist) {
//   const tbody = document.getElementById('player-list'); // Update to match tbody ID

//   // Clear previous entries
//   tbody.innerHTML = '';

//   // Add new entries
//   plist.forEach(player => {
//     const row = document.createElement('tr');
//     row.innerHTML = `<td>${player.name}</td><td>${player.score}</td>`;
//     tbody.appendChild(row);
//   });
// }

// // Function to handle mouse click on canvas
// function handleCanvasClick(event) {
//   const rect = canvas.getBoundingClientRect();
//   const mouseX = event.clientX - rect.left;
//   const mouseY = event.clientY - rect.top;
//   const gridX = Math.floor(mouseX / tileSize);
//   const gridY = Math.floor(mouseY / tileSize);
//   console.log(`Clicked at (${gridX}, ${gridY})`);
//   // Implement logic to swap adjacent tiles and check for matches
// }

// // Add event listener for canvas click
// canvas.addEventListener('click', handleCanvasClick);

// // Function to handle drag start
// function handleDragStart(event) {
//   event.dataTransfer.setData('text/plain', event.target.id);
// }

// // Function to handle drag over
// function handleDragOver(event) {
//   event.preventDefault();
// }

// // Function to handle drop
// function handleDrop(event) {
//   event.preventDefault();
//   const data = event.dataTransfer.getData('text/plain');
//   const draggedElement = document.getElementById(data);
//   const targetElement = event.target;

//   // Swap images if both elements are fruit tiles
//   if (draggedElement && targetElement && draggedElement.classList.contains('fruit') && targetElement.classList.contains('fruit')) {
//     const tempSrc = draggedElement.src;
//     draggedElement.src = targetElement.src;
//     targetElement.src = tempSrc;
//   }
// }

// // Add event listeners for drag and drop
// canvas.addEventListener('dragstart', handleDragStart);
// canvas.addEventListener('dragover', handleDragOver);
// canvas.addEventListener('drop', handleDrop);

// // Function to handle drag start
// function handleDragStart(event) {
//   event.dataTransfer.setData('text/plain', event.target.id);
// }

// // Function to handle drag over
// function handleDragOver(event) {
//   event.preventDefault();
// }

// // Function to handle drop
// function handleDrop(event) {
//   event.preventDefault();
//   const data = event.dataTransfer.getData('text/plain');
//   const draggedElement = document.getElementById(data);
//   const targetElement = event.target;

//   // Swap images if both elements are fruit tiles
//   if (draggedElement && targetElement && draggedElement.classList.contains('fruit') && targetElement.classList.contains('fruit')) {
//     const tempSrc = draggedElement.src;
//     draggedElement.src = targetElement.src;
//     targetElement.src = tempSrc;
//   }
// }

// // Function to send messages to server
// function send(event, message) {
//   console.log(`Sending message: ${message}`);
//   Socket.emit(event, message);
// }

// // Function to handle login
// function login(name) {
//   send('login', { username: name });
// }

// // Function to add event handlers
// function addEventHandlers() {
//   const loginButton = document.getElementById('login-button');
//   loginButton.addEventListener('click', () => {
//     const name = document.getElementById('username-input').value; // Update to match input ID
//     login(name);
//   });
// }

// // Execute when the DOM is fully loaded
// document.addEventListener('DOMContentLoaded', () => {
//   addEventHandlers();
//   console.log(`Established connection to server at ${SERVER}`);
//   // Socket.io connection code here
// });


// // Constants
// const tileSize = 40;
// const rows = 10;
// const cols = 10;
// const fruitNames = ['appleGreen', 'appleRed', 'cherry', 'grape', 'orange', 'strawberry', 'watermelon'];

// // Initialize grid and fill with random fruits
// let grid = [];
// for (let i = 0; i < rows; i++) {
//   const row = [];
//   for (let j = 0; j < cols; j++) {
//     const randomIndex = Math.floor(Math.random() * fruitNames.length);
//     row.push(randomIndex + 1); // Add 1 to avoid 0 index (for empty cell)
//   }
//   grid.push(row);
// }

// // Pre-load images
// const fruitImages = [];
// const promises = fruitNames.map(name => {
//   return new Promise((resolve, reject) => {
//     const img = new Image();
//     img.onload = () => resolve(img);
//     img.onerror = () => reject(new Error(`Failed to load image: ${name}`));
//     img.src = `../images/${name}.png`;
//   });
// });

// Promise.all(promises)
//   .then(images => {
//     fruitImages.push(...images);
//     drawGrid(); // Draw grid after images are loaded
//   })
//   .catch(error => {
//     console.error(error);
//   });

// // Initialize canvas and context
// const canvas = document.getElementById('fruit-grid');
// const ctx = canvas.getContext('2d');

// // Variables for dragging
// let startX = 0;
// let startY = 0;
// let isDragging = false;

// // Function to draw grid
// function drawGrid() {
//   ctx.clearRect(0, 0, canvas.width, canvas.height);
//   for (let y = 0; y < rows; y++) {
//     for (let x = 0; x < cols; x++) {
//       const fruitIndex = grid[y][x];
//       if (fruitIndex !== 0) {
//         const img = fruitImages[fruitIndex - 1];
//         ctx.drawImage(img, x * tileSize, y * tileSize, tileSize, tileSize);
//       }
//     }
//   }
// }

// // Function to get grid indices from mouse coordinates
// function getGridIndices(mouseX, mouseY) {
//   const gridX = Math.floor(mouseX / tileSize);
//   const gridY = Math.floor(mouseY / tileSize);
//   return { x: gridX, y: gridY };
// }

// // Event listener for mouse down
// canvas.addEventListener('mousedown', (event) => {
//   const { offsetX, offsetY } = event;
//   const { x, y } = getGridIndices(offsetX, offsetY);
//   startX = x;
//   startY = y;
//   isDragging = true;
// });

// // Event listener for mouse move
// canvas.addEventListener('mousemove', (event) => {
//   if (!isDragging) return;
//   const { offsetX, offsetY } = event;
//   drawGrid();
//   const img = fruitImages[grid[startY][startX] - 1];
//   ctx.drawImage(img, offsetX - tileSize / 2, offsetY - tileSize / 2, tileSize, tileSize);
// });

// // Event listener for mouse up
// canvas.addEventListener('mouseup', (event) => {
//   if (!isDragging) return;
//   isDragging = false;
//   const { offsetX, offsetY } = event;
//   const { x: dropX, y: dropY } = getGridIndices(offsetX, offsetY);
//   const { x: draggedX, y: draggedY } = getGridIndices(startX * tileSize, startY * tileSize);
//   const isAdjacent = Math.abs(dropX - draggedX) <= 1 && Math.abs(dropY - draggedY) <= 1;
//   if (isAdjacent) {
//     swapFruits(draggedX, draggedY, dropX, dropY);
//     drawGrid();
//     handleMatchesAndReplacement();
//   } else {
//     drawGrid();
//   }
// });

// // Function to swap fruits in the grid
// function swapFruits(x1, y1, x2, y2) {
//   const temp = grid[y1][x1];
//   grid[y1][x1] = grid[y2][x2];
//   grid[y2][x2] = temp;
// }

// // Function to handle matches and replacement
// function handleMatchesAndReplacement() {
//   // Implement logic to check for matches and replace tiles
// }

// // Function to handle mouse click on canvas
// function handleCanvasClick(event) {
//   const rect = canvas.getBoundingClientRect();
//   const mouseX = event.clientX - rect.left;
//   const mouseY = event.clientY - rect.top;
//   console.log(`Clicked at (${mouseX}, ${mouseY})`);
//   // Implement logic to handle click event
// }

// // Add event listener for canvas click
// canvas.addEventListener('click', handleCanvasClick);
// Constants
const tileSize = 40;
const rows = 10;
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
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const fruitIndex = grid[y][x];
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
canvas.addEventListener('mouseup', (event) => {
  if (!isDragging) return; // Return if not dragging
  const { offsetX, offsetY } = event;
  const { x: dropX, y: dropY } = getGridIndices(offsetX, offsetY);
  if (!isValidCell(dropX, dropY) || grid[dropY][dropX] === -1) {
    // Reset dragging state if dropped outside the grid or on an empty cell
    isDragging = false;
    drawGrid();
    return;
  }
  const isAdjacent = Math.abs(dropX - startX) <= 1 && Math.abs(dropY - startY) <= 1;
  if (isAdjacent && (startX !== dropX || startY !== dropY)) {
    // Swap fruits if dropped on an adjacent cell
    swapFruits(startX, startY, dropX, dropY);
    checkMatchesAndUpdate();
    updateScores(); // Update scores after swapping
  } else {
    drawGrid();
  }
  isDragging = false; // Reset dragging state
});



// Function to swap fruits in the grid
function swapFruits(x1, y1, x2, y2) {
  const temp = grid[y1][x1];
  grid[y1][x1] = grid[y2][x2];
  grid[y2][x2] = temp;
  lastDropX = x2;
  lastDropY = y2;

  // Send AJAX request to the server to update the grid
  const data = {
    action: 'swap',
    startX: x1,
    startY: y1,
    dropX: x2,
    dropY: y2
  };

  $.ajax({
    type: 'POST',
    url: 'update-grid.php', // Replace 'update-grid.php' with your server endpoint
    data: data,
    success: function(response) {
      // Handle success response
      console.log(response);
      drawGrid(); // Redraw the grid after updating
    },
    error: function(xhr, status, error) {
      // Handle error
      console.error(xhr.responseText);
    }
  });
}

// Function to check for matches and update the grid
function checkMatchesAndUpdate() {
  // Send AJAX request to the server to check for matches
  const data = {
    action: 'check_matches'
  };

  $.ajax({
    type: 'POST',
    url: 'check-matches.php', // Replace 'check-matches.php' with your server endpoint
    data: data,
    success: function(response) {
      // Handle success response
      console.log(response);
      drawGrid(); // Redraw the grid after updating
    },
    error: function(xhr, status, error) {
      // Handle error
      console.error(xhr.responseText);
    }
  });
}

// Function to update player scores based on matches
function updateScores() {
  // Send AJAX request to the server to update scores
  const data = {
    action: 'update_scores',
    matchedFruits: matchedFruits,
    pointsPerTile: pointsPerTile
  };

  $.ajax({
    type: 'POST',
    url: 'update-scores.php', // Replace 'update-scores.php' with your server endpoint
    data: data,
    success: function(response) {
      // Handle success response
      console.log(response);
      displayPlayerList(JSON.parse(response)); // Update player list
    },
    error: function(xhr, status, error) {
      // Handle error
      console.error(xhr.responseText);
    }
  });
}

// Function to display player list
function displayPlayerList(plist) {
  const tbody = document.getElementById('player-list'); // Update to match tbody ID

  // Clear previous entries
  tbody.innerHTML = '';

  // Add new entries
  for (const player of plist) {
    const row = `<tr><td>${player.name}</td><td>${player.score}</td></tr>`;
    tbody.innerHTML += row;
  }
}

