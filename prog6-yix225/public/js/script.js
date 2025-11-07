// document.addEventListener("DOMContentLoaded", () => {
//   const canvas = document.getElementById("myCanvas");
//   const ctx = canvas.getContext("2d");
//   const launchButton = {
//     x: 50,
//     y: canvas.height / 2,
//     width: 150, // Increased width for easier clicking
//     height: 70, // Increased height for easier clicking
//     colors: ["#3498db", "#e74c3c", "#2ecc71", "#f39c12"], // Array of colors for the button
//     colorIndex: 0, // Index to track current color
//     text: "Launch",
//     dx: 2, // Change in x direction per frame
//     dy: 1, // Change in y direction per frame
//     word: "",
//     clicked: false // Flag to track if the button is clicked
//   };

//   let movingWords = []; // Array to store moving words

//   // Draw launch button
//   function drawButton() {
//     ctx.fillStyle = launchButton.clicked ? launchButton.colors[launchButton.colorIndex] : launchButton.colors[0];
//     ctx.fillRect(launchButton.x, launchButton.y, launchButton.width, launchButton.height);
//     ctx.fillStyle = "#fff";
//     ctx.font = "24px Arial";
//     ctx.fillText(launchButton.text, launchButton.x + 35, launchButton.y + 45);
//   }

//   // Move button across the canvas
//   function launchButtonAnimation() {
//     // Move button across the canvas
//     launchButton.x += launchButton.dx;
//     launchButton.y += launchButton.dy;

//     // Check for collision with edges and change direction
//     if (launchButton.x <= 0 || launchButton.x + launchButton.width >= canvas.width) {
//       launchButton.dx *= -1;
//     }
//     if (launchButton.y <= 0 || launchButton.y + launchButton.height >= canvas.height) {
//       launchButton.dy *= -1;
//     }

//     // Clear canvas and redraw button
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
//     drawButton();

//     // Check if moving words exist
//     movingWords.forEach((word, index) => {
//       // Move the word
//       word.x += word.dx;
//       word.y += word.dy;

//       // Check for collision with canvas edges and change direction
//       if (word.x <= 0 || word.x + ctx.measureText(word.word).width >= canvas.width) {
//         word.dx *= -1;
//       }
//       if (word.y <= 0 || word.y + 24 >= canvas.height) { // Assuming font size is 24px
//         word.dy *= -1;
//       }

//       // Draw the word
//       ctx.fillStyle = "#000";
//       ctx.font = "24px Arial";
//       ctx.fillText(word.word, word.x, word.y);

//       // Check if the word has been clicked
//       if (word.clicked) {
//         // Remove the word from the array
//         movingWords.splice(index, 1);
//       }
//     });

//     // Request animation frame
//     requestAnimationFrame(launchButtonAnimation);
//   }

//   // Event listener for button click
//   canvas.addEventListener("click", () => {
//     if (!launchButton.clicked) {
//       // AJAX call to server to get word
//       fetch("/getWord")
//         .then(response => response.json())
//         .then(data => {
//           launchButton.word = data.word;
//           launchButton.clicked = true;
//           movingWords.push({
//             x: canvas.width / 2,
//             y: canvas.height / 2,
//             dx: Math.random() * 4 - 2, // Random velocity in x direction
//             dy: Math.random() * 4 - 2, // Random velocity in y direction
//             word: data.word,
//             clicked: false
//           });
//           drawButton();
//           launchButtonAnimation();
//         })
//         .catch(error => console.error("Error fetching word:", error));
//     } else {
//       // Change button color on click
//       launchButton.colorIndex = (launchButton.colorIndex + 1) % launchButton.colors.length;
//       drawButton();
//       launchButton.clicked = false;
//     }
//   });

//   // Initial draw of button
//   drawButton();
// });
document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("myCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let movingRectangles = []; // Array to store moving rectangles
    let speed = 3; // Initial speed
    let speedIncreased = false; // Flag to track if speed is increased
  
    // Generate a random color
    function getRandomColor() {
      return '#' + Math.floor(Math.random() * 16777215).toString(16);
    }
  
    // Get a random word from the server
    function getRandomWord() {
      return fetch("/getWord")
        .then(response => response.json())
        .then(data => data.word)
        .catch(error => {
          console.error("Error fetching word:", error);
          return '';
        });
    }
  
    // Draw rectangle with word
    function drawRectangle(x, y, width, height, color, word) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, width, height);
  
      // Determine text color based on background color
      const textColor = getContrastColor(color);
      ctx.fillStyle = textColor;
      ctx.font = "24px Arial";
      ctx.fillText(word, x + 10, y + height / 2 + 10); // Adjust text position as needed
    }
  
    // Get contrast color for text based on background color
    function getContrastColor(color) {
      // Convert color to RGB
      const r = parseInt(color.substring(1, 3), 16);
      const g = parseInt(color.substring(3, 5), 16);
      const b = parseInt(color.substring(5, 7), 16);
  
      // Calculate luminance
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
      // Return black or white based on luminance
      return luminance > 0.5 ? "#000" : "#fff";
    }
  
    // Animation loop for moving rectangles
    function animateRectangles() {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
  
      // Update and draw each rectangle
      movingRectangles.forEach(rectangle => {
        rectangle.x += rectangle.dx;
        rectangle.y += rectangle.dy;
  
        // Check for collision with canvas edges and bounce off
        if (rectangle.x <= 0 || rectangle.x + rectangle.width >= canvas.width) {
          rectangle.dx *= -1;
        }
        if (rectangle.y <= 0 || rectangle.y + rectangle.height >= canvas.height) {
          rectangle.dy *= -1;
        }
  
        drawRectangle(rectangle.x, rectangle.y, rectangle.width, rectangle.height, rectangle.color, rectangle.word);
      });
  
      // Request next animation frame
      requestAnimationFrame(animateRectangles);
    }
  
    // Event listener for launch button click
    document.getElementById("launchButton").addEventListener("click", () => {
      getRandomWord().then(randomWord => {
        const wordLength = randomWord.length;
        const width = wordLength * 12 + 20; // Adjust size based on word length
        const height = 50; // Fixed height for the rectangle
        const newRectangle = {
          x: Math.random() * (canvas.width - width), // Random initial x coordinate
          y: Math.random() * (canvas.height - height), // Random initial y coordinate
          dx: Math.random() * 6 - 3, // Random initial velocity in x direction
          dy: Math.random() * 6 - 3, // Random initial velocity in y direction
          color: getRandomColor(),
          word: randomWord,
          width: width,
          height: height
        };
        movingRectangles.push(newRectangle);
        if (!speedIncreased) {
          speed *= 2;
          speedIncreased = true;
        }
      });
    });
  
    // Start animation when page loads
    animateRectangles();
  });
  