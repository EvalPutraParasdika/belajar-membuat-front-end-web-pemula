const STORAGE_KEY = "BOOKSHELF_APPS";
let books = [];

function isStorageExist() {
  return typeof Storage !== "undefined";
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) books = JSON.parse(data);
}

function renderBooks(filter = "") {
  const incompleteList = document.getElementById("incompleteBookList");
  const completeList = document.getElementById("completeBookList");

  incompleteList.innerHTML = "";
  completeList.innerHTML = "";

  books
    .filter(book =>
      book.title.toLowerCase().includes(filter.toLowerCase())
    )
    .forEach(book => {
      const el = createBookElement(book);
      book.isComplete ? completeList.append(el) : incompleteList.append(el);
    });
}

function createBookElement(book) {
  const container = document.createElement("div");
  container.setAttribute("data-bookid", book.id);
  container.setAttribute("data-testid", "bookItem");

  container.innerHTML = `
    <h3 data-testid="bookItemTitle">${book.title}</h3>
    <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
    <p data-testid="bookItemYear">Tahun: ${book.year}</p>
    <div>
      <button data-testid="bookItemIsCompleteButton">
        ${book.isComplete ? "Belum selesai dibaca" : "Selesai dibaca"}
      </button>
      <button data-testid="bookItemDeleteButton">Hapus Buku</button>
      <button data-testid="bookItemEditButton">Edit Buku</button>
    </div>
  `;

  container.querySelector('[data-testid="bookItemIsCompleteButton"]')
    .addEventListener("click", () => toggleBook(book.id));

  container.querySelector('[data-testid="bookItemDeleteButton"]')
    .addEventListener("click", () => deleteBook(book.id));

  container.querySelector('[data-testid="bookItemEditButton"]')
    .addEventListener("click", () => editBook(book.id));

  return container;
}

function addBook(title, author, year, isComplete) {
  books.push({
    id: +new Date(),
    title,
    author,
    year: Number(year),
    isComplete
  });

  saveData();
  renderBooks();
}

function deleteBook(id) {
  books = books.filter(book => book.id !== id);
  saveData();
  renderBooks();
}

function toggleBook(id) {
  const book = books.find(b => b.id === id);
  if (!book) return;

  book.isComplete = !book.isComplete;
  saveData();
  renderBooks();
}

function editBook(id) {
  const book = books.find(b => b.id === id);
  if (!book) return;

  const title = prompt("Edit Judul:", book.title);
  const author = prompt("Edit Penulis:", book.author);
  const year = prompt("Edit Tahun:", book.year);

  if (title && author && year) {
    book.title = title;
    book.author = author;
    book.year = Number(year);

    saveData();
    renderBooks();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (!isStorageExist()) {
    alert("Browser tidak mendukung localStorage");
    return;
  }

  loadData();
  renderBooks();

  document.getElementById("bookForm")
    .addEventListener("submit", e => {
      e.preventDefault();

      addBook(
        document.getElementById("bookFormTitle").value,
        document.getElementById("bookFormAuthor").value,
        document.getElementById("bookFormYear").value,
        document.getElementById("bookFormIsComplete").checked
      );

      e.target.reset();
    });

  document.getElementById("searchBook")
    .addEventListener("submit", e => {
      e.preventDefault();
      renderBooks(document.getElementById("searchBookTitle").value);
    });
});