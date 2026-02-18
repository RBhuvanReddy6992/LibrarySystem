import { useState } from "react";
import { addBook } from "../services/bookService";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const [book, setBook] = useState({
    isbn: "",
    title: "",
    author: "",
    genre: "",
    status: "AVAILABLE",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addBook(book);
      alert("Book added successfully");
      navigate("/dashboard/books");
    } catch (err) {
      console.error(err);
      alert("Failed to add book");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="isbn" placeholder="ISBN" onChange={handleChange} required />
      <input name="title" placeholder="Title" onChange={handleChange} required />
      <input name="author" placeholder="Author" onChange={handleChange} required />
      <input name="genre" placeholder="Genre" onChange={handleChange} required />
      <button type="submit">Save</button>
    </form>
  );
};

export default AddBook;
