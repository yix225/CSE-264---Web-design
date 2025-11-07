// Put your name and ID here 
//name: Yinuo Xu
// ID: yix225

const express = require("express");
const path = require("path");
const sqlite3 = require("better-sqlite3");

const app = express();
const db = sqlite3("top40.db");
// const db = sqlite3(path.resolve(__dirname, "top40.db"));


app.use(express.static(
  path.resolve(__dirname, "public")
));

app.get("/artists", function(req, res) {
  const query = db.prepare(`SELECT DISTINCT artist FROM songlist ORDER BY artist`);
  const result = query.all();
  res.json(result.map((row) => row.artist));
});
app.get("/titles", function(req, res) {
  const artist = req.query.artist || '';
  const keyword = req.query.keyword || '';
  const query = db.prepare(`SELECT DISTINCT title FROM songlist WHERE artist LIKE '%${artist}%' AND title LIKE '%${keyword}%' `);
  const result = query.all();
  res.json(result);
});

app.get("/search", function(req, res) {
  const{artist, keyword} = req.query;
  let queryStr = `SELECT * FROM songlist WHERE TRUE`;
  const params ={};

  if (artist) {
    queryStr += ` AND artist = :artist`;
    params.artist = artist;
  }
  if (keyword) {
    queryStr += ` AND title LIKE :keyword`;
    params.keyword = `%${keyword}%`;
  }
  const query = db.prepare(queryStr);
  const result = query.all(params);
  res.json(result);
}
);

app.listen(3000, function() {
  console.log("Server is running on http://localhost:3000");
}
);

