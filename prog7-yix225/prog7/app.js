// Put your name and ID here
//yinuo xu
//yix225

// const { create } = require("domain");
const express = require("express");
const path = require("path");

const app = express();

// app.use(express.static(
//   path.resolve(__dirname, "public")
// ));


// Serve static files with correct MIME types
app.use(express.static('public', { 'Content-Type': 'application/javascript' }));

const server = app.listen(3001, () =>{
  console.log("Starting Fruit Smash");
  console.log("http://localhost:3001");
} );
