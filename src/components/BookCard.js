import React from "react";

function BookCard({ book, deleteBook }) {
  return (
    <div className="card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>{book.status}</p>

      <button onClick={() => deleteBook(book.id)}>
        Delete
      </button>
    </div>
  );
}

export default BookCard;