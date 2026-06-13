import React, { useState } from "react";

function BookForm({ addBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("Want to Read");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !author) {
      alert("Please enter book title and author");
      return;
    }

    const newBook = {
      id: Date.now(),
      title,
      author,
      status,
    };

    addBook(newBook);

    setTitle("");
    setAuthor("");
    setStatus("Want to Read");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Want to Read">Want to Read</option>
        <option value="Reading">Reading</option>
        <option value="Read">Read</option>
      </select>

      <button type="submit">Add Book</button>
    </form>
  );
}

export default BookForm;