$(document).ready(() => {
  updateDropdowns();

  $("#add").click(() => {
      addBook();
  });

  $("#list").click(() => {
      listBooks();
  });
});
function updateDropdowns() {
  $.get("/list", (data) => {
      const books = JSON.parse(data);
      const authors = [];
      const publishers = [];

      books.forEach((book) => {
          if (!authors.includes(book.author)) {
              authors.push(book.author);
          }
          if (!publishers.includes(book.publisher)) {
              publishers.push(book.publisher);
          }
      });

      authors.sort();
      publishers.sort();

      // Clear existing options in dropdowns
      $("#authorDropdown").empty();
      $("#publisherDropdown").empty();

      authors.forEach((a) => {
          $("#authorDropdown").append(`<option value="${a}">${a}</option>`);
      });

      publishers.forEach((p) => {
          $("#publisherDropdown").append(`<option value="${p}">${p}</option>`);
      });

      // Add a blank option to allow selecting a new author or publisher
      $("#authorDropdown").prepend('<option value="" disabled selected>Select or Add Author</option>');
      $("#publisherDropdown").prepend('<option value="" disabled selected>Select or Add Publisher</option>');
  });
}

function addBook() {
  const title = $("#title").val();
  const author = $("#authorDropdown").val() || $("#authorInput").val().trim();
  const genre = $("#genre").val();
  const publisher = $("#publisherDropdown").val() || $("#publisherInput").val().trim();
  const year = $("#year").val();
  const type = $("input[name='type']:checked").map(function () {
      return this.value;
  }).get();

  const bookData = { title, author, genre, publisher, year, type };

  $.ajax({
      type: "POST",
      url: "/add",
      contentType: "application/json; charset=utf-8",
      data: JSON.stringify(bookData),
      success: function (data) {
          const books = JSON.parse(data);

          // Clear form fields
          $("#title").val("");
          $("#year").val("");
          $("#authorInput").val("");
          $("#publisherInput").val("");
          $("input[name='type']").prop("checked", false);

          // Update dropdowns
          updateDropdowns();

          // Show a success message
          alert("Book added successfully!");
      },
      error: function (error) {
          console.error("Error adding book:", error);
      }
  });
}



function listBooks() {
  $.ajax({
      type: "GET",
      url: "/list",
      dataType: "json",
      success: function (books) {
          appendToBookTable(books);
      },
      error: function (error) {
          console.error("Error listing books:", error);
      }
  });
}

function appendToBookTable(books) {
  const bookListContainer = $("#result");
  bookListContainer.empty(); // Clear existing content

  if (books.length > 0) {
      const table = $("<table>").addClass("book-table");

      // Add table header
      const headerRow = $("<tr>").append(
          $("<th>").text("Title"),
          $("<th>").text("Author"),
          $("<th>").text("Genre"),
          $("<th>").text("Publisher"),
          $("<th>").text("Year"),
          $("<th>").text("Type of Book")
      );
      table.append(headerRow);

      const uniqueBooks = {};

      books.forEach((book) => {
          const bookKey = `${book.title}_${book.author}_${book.genre}_${book.publisher}_${book.year}_${book.type.join(",")}`;
          if (!uniqueBooks[bookKey]) {
              const typeList = book.type.join(", ");
              const row = $("<tr>").append(
                  $("<td>").text(book.title),
                  $("<td>").text(book.author),
                  $("<td>").text(book.genre),
                  $("<td>").text(book.publisher),
                  $("<td>").text(book.year),
                  $("<td>").text(typeList)
              );
              table.append(row);
              uniqueBooks[bookKey] = true;
          }
      });

      bookListContainer.append(table);
  } else {
      bookListContainer.text("No books available.");
  }
}

$(() => {
  updateDropdowns();

});
