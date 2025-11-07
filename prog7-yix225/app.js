// Put your name and ID here

// const { create } = require("domain");
const express = require("express");
const path = require("path");
// const { Server } = require("socket.io");

const app = express();

app.use(express.static(
  path.resolve(__dirname, "public")
));


// app.use(function(req, res) {
//   res.setHeader("Access-Control-Allow-Origin", "*");
//   res.writeHead(200, { "Content-Type": "text/plain" });
//   res.end("Invalid Request.");
//   next();
// });
// const server = createServer(app);
// const io = new Server(server);

app.listen(3000, () =>{
  console.log("Starting Fruit Smash");
  console.log("http://localhost:3000");
} );


