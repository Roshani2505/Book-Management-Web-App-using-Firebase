const databaseURL = "https://bookmanagementapp-e228a-default-rtdb.asia-southeast1.firebasedatabase.app";

// Add Book
const addBookForm = document.getElementById("addBookForm");
addBookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const book = {
    title: document.getElementById("title").value,
    author: document.getElementById("author").value,
    price: parseFloat(document.getElementById("price").value),
    coverImageURL: document.getElementById("cover").value
  };

  fetch(`${databaseURL}/books.json`, {
    method: "POST",
    body: JSON.stringify(book)
  })
  .then(res => res.json())
  .then(data => {
    console.log("Book added:", data);
    getBooks(); // Refresh book list
    addBookForm.reset();
  });
});

// Fetch & Display Books
const booksContainer = document.getElementById("booksContainer");

function getBooks() {
  fetch(`${databaseURL}/books.json`)
    .then(res => res.json())
    .then(data => {
      booksContainer.innerHTML = ""; // Clear previous
      if (data) {
        Object.keys(data).forEach(id => {
          const book = data[id];
          const card = document.createElement("div");
          card.classList.add("book-card");
          card.innerHTML = `
            <img src="${book.coverImageURL}" alt="${book.title}">
            <div class="content">
              <h3>${book.title}</h3>
              <p><strong>Author:</strong> ${book.author}</p>
              <p><strong>Price:</strong> $${book.price}</p>
              <button class="updateBtn">Update Author</button>
              <button class="deleteBtn">Delete</button>
            </div>
          `;

          // Update Author
          card.querySelector(".updateBtn").onclick = () => {
            const newAuthor = prompt("Enter new author name:", book.author);
            if (newAuthor) {
              fetch(`${databaseURL}/books/${id}.json`, {
                method: "PATCH", // partial update
                body: JSON.stringify({ author: newAuthor })
              })
              .then(res => res.json())
              .then(() => getBooks());
            }
          };

          // Delete Book
          card.querySelector(".deleteBtn").onclick = () => {
            fetch(`${databaseURL}/books/${id}.json`, { method: "DELETE" })
              .then(res => res.json())
              .then(() => getBooks());
          };

          booksContainer.appendChild(card);
        });
      }
    });
}

// Initial fetch on page load
getBooks();
