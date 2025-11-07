// Put your name and ID here 

const express = require("express");
const path = require("path");
const fs = require("fs").promises;

const app = express();


let words = [];

async function readWordsFromFile() {
  try {
    const data = await fs.readFile(path.resolve(__dirname, "words.txt"), "utf-8");
    words = data.split("\n").map(word => word.trim());
    // console.log("Words loaded from file:", words); 
  } catch (error) {
    console.error("Error reading file:", error);
  }
}

app.get("/getWord", (req, res) => {
  const randomIndex = Math.floor(Math.random() * words.length);
  const randomWord = words[randomIndex];
  res.json({ word: randomWord });
});

app.use(express.static(path.resolve(__dirname, "public")));

app.listen(3000, () => {
  console.log(`Server is running on http://localhost:3000`);
  readWordsFromFile();
})