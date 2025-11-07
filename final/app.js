// Put your name and ID here

// const { create } = require("domain");
const express = require("express");
const path = require("path");
// const { Server } = require("socket.io");

const app = express();

app.use(express.static(
  path.resolve(__dirname, "public")
));

app.listen(3000, () =>{
  console.log("Starting Gomoku");
  console.log("http://localhost:3000");
} );


