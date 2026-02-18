import { useEffect, useState } from "react";
import { getBooksPaginated } from "../services/bookService";

function BookList() {
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const loadBooks = async () => {
      const res = await getBooksPaginated(page, 5);
      setBooks(res.data.content);
      setTotalPages(res.data.totalPages);
    };
    loadBooks();
  }, [page]);

  return (
    <div>
      <h2>Books</h2>

      <table>
        <thead>
          <tr>
            <th>ISBN</th>
            <th>Title</th>
            <th>Author</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {books.map(book => (
            <tr key={book.isbn}>
              <td>{book.isbn}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <button
        disabled={page === 0}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      <span> Page {page + 1} of {totalPages} </span>

      <button
        disabled={page === totalPages - 1}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default BookList;
