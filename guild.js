// Домашнее задание 6. Книжная полка
const books = [
  { title: 'Хоббит', author: 'Толкин' },
  { title: 'Маленький принц', author: 'Сент-Экзюпери' },
  { title: 'Алиса в Стране чудес', author: 'Кэрролл' }
];
console.log('Старт! Файл подключён');
// DOM-код пишите здесь. Условия — в слайдах ДЗ.

// 1 - 3
const libraryTitle = document.querySelector("#library-title");
libraryTitle.textContent = "Моя библиотека";

const libraryDescription = document.querySelector("#library-description");
libraryDescription.textContent = "Книги для следующего приключения";

const libraryLink = document.querySelector("#library-link");
libraryLink.textContent = "Посмотреть книги";
libraryLink.href = "#books";

// 4 - 6

libraryTitle.classList.add("ready");

const booksStorage = document.querySelector("#books");

for (const book of books) {
  const bookToAdd = document.createElement("article");
  bookToAdd.classList.add("training-card");
  
  const bookTitle = document.createElement("h3");
  bookTitle.textContent = book.title;
  
  const bookAuthor = document.createElement("p");
  bookAuthor.textContent = book.author;

  bookToAdd.append(bookTitle);
  bookToAdd.append(bookAuthor);

  booksStorage.append(bookToAdd);
}

// 7-8

const bookCount = document.querySelector("#book-count");
bookCount.textContent = `${books.length}`;

const bookPlaceholder = document.querySelector("#book-placeholder");
bookPlaceholder.remove();

function renderBooks(list)
{
  booksStorage.replaceChildren();

  for (const book of list) 
  {
    const bookToAdd = document.createElement("article");
    bookToAdd.classList.add("training-card");
    
    const bookTitle = document.createElement("h3");
    bookTitle.textContent = book.title;
    
    const bookAuthor = document.createElement("p");
    bookAuthor.textContent = book.author;

    bookToAdd.append(bookTitle);
    bookToAdd.append(bookAuthor);

    booksStorage.append(bookToAdd);
  }

  bookCount.textContent = `${list.length}`;
}


// below I wrote testing for other lists of books
renderBooks(books);

// renderBooks(books);

// renderBooks([{title: "1984", author: "George"}]);

// renderBooks([]);