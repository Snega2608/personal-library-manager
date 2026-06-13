import React, { useState, useEffect } from "react";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

function Home() {
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("books");
    return savedBooks ? JSON.parse(savedBooks) : [];
  });

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const addBook = (book) => {
    setBooks([...books, book]);
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  return (
    <div>
      <h1>Personal Library Manager</h1>

      <BookForm addBook={addBook} />

      <BookList
        books={books}
        deleteBook={deleteBook}
      />
    </div>
  );
}

export default Home;