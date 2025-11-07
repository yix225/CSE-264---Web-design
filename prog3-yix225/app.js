// Put your name and ID here 
// Yinuo Xu  yix225

const express = require("express");
const path = require("path");

const app = express();
const sprintf = require("sprintf-js").sprintf;

app.set("views", path.resolve(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(
  path.resolve(__dirname, "public")
));

let month = 0;
let year = 0;

  // If your feeling clever, come up with a more streamlined way to write this function
function genCalendar(month, year, req, res) {
  function calcLastDayOfMonth(month) {
    let lastDay = 0;
    if (month === 4 || month === 6 || month === 9 || month === 11)
      lastDay = 30;
    else if (month !== 2)
      lastDay = 31;
    else if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0))
      lastDay = 29;
    else
      lastDay = 28;
    return lastDay;
  }

  function isToday(m,d,y) {
    const today = new Date();
    return m == today.getMonth()+1 && y == today.getFullYear() && d == today.getDate();
  }

  const monthNames = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const lastDayofMonth = new Date(year, month, 0).getDate();
  const firstDayofMonth = new Date(year, month-1, 1).getDay();
  /* Code to create calendar rows and cells goes here */
  // let calendar_string = '<table>';
  let calendar_string = '';
  let dayCounter = 1;
  // let cells = Math.ceil((lastDayofMonth + firstDayofMonth) / 7) * 7;
  for (let i = 0; i < 6; i++) {
    calendar_string += '<tr>';
    for (let j = 0; j < 7; j++) {
      if (i === 0 && j < firstDayofMonth) {
        calendar_string += '<td></td>';
      } else if (dayCounter > lastDayofMonth) {
        calendar_string += '<td></td>';
      } else {
        const isCurrentDay = isToday(month, dayCounter, year);
        calendar_string += `<td${isCurrentDay ? ' class="current-day"' : ''}>${dayCounter}</td>`;
        dayCounter++;
      }
    }
    calendar_string += '</tr>';
  }
  // calendar_string += '</table>';


// console.log(calendar_string);
  res.render("index", {
    month: monthNames[month],
    year: year,
    targetMonth: month,
    targetYear: year,
    calendar: calendar_string
  });
}
app.get("/calendar", function(req, res) {
  if (req.query.month && req.query.year) {
  month = parseInt(req.query.month);
  year = parseInt(req.query.year);
} else {
  let today = new Date();
  month = today.getMonth() + 1;
  year = today.getFullYear();
}
genCalendar(month, year, req, res);
});

app.get("/", function(req, res) {
  res.redirect("/calendar");
});

// http://localhost:3000/calendar/month=9&year=2024
app.get("/calendar/month=:month&year=:year", function(req, res) {
  let targetMonth, targetYear;

  if (req.params.month && req.params.year) {
    targetMonth = parseInt(req.params.month);
    targetYear = parseInt(req.params.year);
  } else {
    let today = new Date();
    targetMonth = today.getMonth() + 1;
    targetYear = today.getFullYear();
  }

  month = targetMonth;
  year = targetYear;

  genCalendar(month, year, req, res);
});

app.get("/backmonth", function(req, res) {
// Assign new month and year and call genCalendar
  month--;
  if (month < 1) {
    month = 12;
    year--;
  }
  genCalendar(month, year, req, res);
});

app.get("/forwardmonth", function(req, res) {
// Assign new month and year and call genCalendar
  month++;
  if (month > 12) {
    month = 1;
    year++;
  }
  genCalendar(month, year, req, res);
});

app.get("/backyear", function(req, res) {
// Assign new month and year and call genCalendar
  year--;
  genCalendar(month, year, req, res);
});

app.get("/forwardyear", function(req, res) {
// Assign new month and year and call genCalendar
  year++;
  genCalendar(month, year, req, res);
});




app.use(function(req, res) {
  res.writeHead(200, {"Content-Type": "text/plain"});
  res.end("404 file not found");
});

app.listen(3000, () => {
  console.log("Server started on http://localhost:3000");
});