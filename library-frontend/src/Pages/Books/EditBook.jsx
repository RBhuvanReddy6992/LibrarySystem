import { useEffect, useState } from "react";
import { getBookByIsbn, updateBook } from "../services/bookService";
import { useNavigate, useParams } from "react-router-dom";
import "./Book.css";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState({ title: "", author: "", genereStatus: "" });

  useEffect(() => {
    getBookByIsbn(id)
      .then(res => setBook(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateBook(id, book)
      .then(() => navigate("/dashboard/books"))
      .catch(err => console.error(err));
  };

  return (
    <div className="book-form-container">
      <h2>Edit Book</h2>

      <form onSubmit={handleSubmit} className="book-form">
        <input
          type="text"
          name="title"
          value={book.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="author"
          value={book.author}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="genereStatus"
          value={book.genereStatus || ""}
          onChange={handleChange}
          placeholder="Genre/Status"
          required
        />

        <button type="submit">Update Book</button>
      </form>
    </div>
  );
};

export default EditBook;
