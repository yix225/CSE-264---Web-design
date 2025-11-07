
// we need to implement a scripts for a 4x4 15 puzzle game with the button reset and scramble
// it is a sliding puzzle. It has 15 square tiles numbered 1 to 15 in a frame that is 4 tile positions high and 4 tile positions wide, with one unoccupied position. Tiles in the same row or column of the open position can be moved by sliding them horizontally or vertically, respectively. The goal of the puzzle is to place the tiles in numerical order (from left to right, top to bottom).
let initialArrangement = [];
document.addEventListener('DOMContentLoaded', function() {
    puzzleInit();
    document.getElementById('reset').addEventListener('click', resetPuzzle);
    document.getElementById('scramble').addEventListener('click', puzzleScramble);
});

function puzzleInit() {
    var puzzle = document.getElementById('puzzle-grid');
    puzzle.innerHTML = '';

    let count = 1;
    var numbers = Array.from({ length: 15 }, (_, i) => i + 1);
    // numbers.sort(() => Math.random() - 0.5);
    numbers.push('');   
    initialArrangement = numbers.slice()
    ; // Save the initial arrangement
    for (var i = 0; i < 4; i++) {
        for (var j = 0; j < 4; j++) {
            var tile = document.createElement('div');
            tile.classList.add('tile');
            tile.innerHTML = numbers[count - 1];
            tile.addEventListener('click', puzzleMove);
            puzzle.appendChild(tile);
            count++;
        }
    }
    
}
function puzzleMove(event) {
    var tile = event.target;
    var tiles = Array.from(document.getElementsByClassName('tile'));
    var empty = tiles.find(tile => tile.innerHTML === '');
    var index = tiles.indexOf(tile);
    var emptyIndex = tiles.indexOf(empty);

    if (isAdjacent(index, emptyIndex)) {
        [tile.innerHTML, empty.innerHTML] = [empty.innerHTML, tile.innerHTML];

        if (isSolved()) {
            // [tile.innerHTML, empty.innerHTML] = [empty.innerHTML, tile.innerHTML]; 
            const puzzleContainer = document.getElementById('puzzle-container');
            puzzleContainer.style.backgroundColor = 'grey'; // Change this to your desired color
            alert('You win!');


        }
    }
}
function isAdjacent(index, emptyIndex) {
    // return index % 4 === emptyIndex % 4 || Math.floor(index / 4) === Math.floor(emptyIndex / 4);
    const row = Math.floor(index / 4);
    const col = index % 4;
    const emptyRow = Math.floor(emptyIndex / 4);
    const emptyCol = emptyIndex % 4;

    return (
        (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
        (Math.abs(col - emptyCol) === 1 && row === emptyRow)
    );
}
function isSolved() {
    var tiles = Array.from(document.getElementsByClassName('tile'));
    return tiles.every((tile, index) => tile.innerHTML === '' || tile.innerHTML == index + 1);
}

function puzzleScramble() {
    var tiles = Array.from(document.getElementsByClassName('tile'));
    for (var i = 0; i < 1000; i++) {
        var neighbors = tiles.filter(tile => {
            var index = tiles.indexOf(tile);
            var emptyIndex = tiles.indexOf(tiles.find(tile => tile.innerHTML === ''));
            return index % 4 === emptyIndex % 4 || Math.floor(index / 4) === Math.floor(emptyIndex / 4);
        });
        var tile = neighbors[Math.floor(Math.random() * neighbors.length)];
        var empty = tiles.find(tile => tile.innerHTML === '');
        [tile.innerHTML, empty.innerHTML] = [empty.innerHTML, tile.innerHTML];
    }
}

function resetPuzzle() {

    const puzzleContainer = document.getElementById('puzzle-container');
    puzzleContainer.style.backgroundColor = 'lightblue';

    const puzzleGrid = document.getElementById('puzzle-grid');
    puzzleGrid.innerHTML = '';  // Clear the puzzle content

    const originalOrder = Array.from({ length: 15 }, (_, i) => i + 1);
    originalOrder.push(''); // Add the blank cell

    // Display the puzzle with the original order
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            const tile = document.createElement('div');
            tile.classList.add('tile');
            tile.innerHTML = originalOrder[i * 4 + j];
            tile.addEventListener('click', puzzleMove);
            puzzleGrid.appendChild(tile);
        }
    }

    initialArrangement = originalOrder.slice(); // Save the initial arrangement

    
    
}

    