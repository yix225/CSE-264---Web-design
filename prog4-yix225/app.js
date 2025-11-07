// Yinuo Xu
// Yix225

const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();


app.use(express.static(
  path.resolve(__dirname, "public")
));
app.use(bodyParser.json());

let author = [];
let publisher = [];
// Insert code here
class Book {
  constructor(title, author,genre,publisher, year,type) {
    this.title = title;
    this.author = author;
    this.genre = genre;
    this.publisher = publisher;
    this.year = year;
    this.type = type;
  }
}
let books = {};
function listBooks(res){
  let bookList = [];
  for (let key in books){
    bookList.push(books[key]);
  }
  const data = JSON.stringify(bookList);
  res.send(data);
}

app.get("/list", (req, res) => {
  listBooks(res);
});
app.get("/add", (req, res)=>{
  const title = req.query.title;
  const author = req.query.author;
  const genre = req.query.genre;
  const publisher = req.query.publisher;
  const year = req.query.year;
  const type = req.query.type;
  const book = new Book(title, author, genre, publisher, year, type);
  books[book.title] = book;
  listBooks(res);
}
);

app.post("/add", (req, res) => {
  const book = new Book(req.body.title, req.body.author, req.body.genre, req.body.publisher, req.body.year, req.body.type);
  if(!author.includes(book.author)){
    author.push(book.author);
  }
  if (!publisher.includes(book.publisher)){
    publisher.push(book.publisher);
  }
  books[book.title] = book;
  listBooks(res);
});

app.listen(3000 , () => {
  console.log("Server is running on port 3000");
});
