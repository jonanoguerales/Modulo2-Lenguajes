console.log("************** DELIVERABLE 04 *********************");

function isBookRead(books, titleToSearch) {
  const book = books.find(b => b.title === titleToSearch);
  return book ? book.isRead : false;
}

const books = [
  { title: "Harry Potter y la piedra filosofal", isRead: true },
  { title: "Canción de hielo y fuego", isRead: false },
  { title: "Devastación", isRead: true },
];

console.log(isBookRead(books, "Devastación")); // true
console.log(isBookRead(books, "Canción de hielo y fuego")); // false
console.log(isBookRead(books, "Los Pilares de la Tierra")); // false


/* console.log("************ Opcional ************");

interface Book {
  title: string;
  isRead: boolean;
};

function isBookRead2(books: Book[], titleToSearch: string): boolean {
  const book = books.find(b => b.title === titleToSearch);
  return book ? book.isRead : false;
}

const books2: Book[] = [
  { title: "Harry Potter y la piedra filosofal", isRead: true },
  { title: "Canción de hielo y fuego", isRead: false },
  { title: "Devastación", isRead: true },
];

console.log(isBookRead2(books2, "Devastación")); // true
console.log(isBookRead2(books2, "Canción de hielo y fuego")); // false
console.log(isBookRead2(books2, "Los Pilares de la Tierra")); // false */