import React from "react";
import BookCard from "./BookCard";

function BookList({ books, deleteBook }) {
  return (
    <div>
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          deleteBook={deleteBook}
        />
      ))}
    </div>
  );
}

export default BookList;