package com.SpringBoot.LibraryManagementSystem.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import com.SpringBoot.LibraryManagementSystem.Exception.BookNotFoundException;
import com.SpringBoot.LibraryManagementSystem.Model.Books;
import com.SpringBoot.LibraryManagementSystem.Repository.Library;
@Service
public class LibraryService {

    @Autowired
    private Library l1;

    // Get all books
    public List<Books> getAllBooks() {
        return l1.findAll();
    }

    // Get book by ISBN
    public Books getBookById(int isbn) {
        return l1.findById(isbn)
                 .orElseThrow(() -> new BookNotFoundException("Book not found with ISBN: " + isbn));
    }

    // Get book by title
    public Books getBookByTitle(String title) {
        Books b = l1.findByTitle(title);
        if (b == null) {
            throw new BookNotFoundException("Book not found with title: " + title);
        }
        return b;
    }

    // Save a new book
    public Books saveBook(Books book) {
        return l1.save(book);
    }

    public List<Books> saveBooks(List<Books> books) {
        return l1.saveAll(books);
    }

    // Update existing book
    public Books updateBook(int isbn, Books b) {
        if (!l1.existsById(isbn)) {
            throw new BookNotFoundException("Book not found with ISBN: " + isbn);
        }
        b.setIsbn(isbn);
        return l1.save(b);
    }

    // Delete book by ISBN
    public void deleteById(int isbn) {
        if (!l1.existsById(isbn)) {
            throw new BookNotFoundException("Book not found with ISBN: " + isbn);
        }
        l1.deleteById(isbn);
    }
    
    public Page<Books> getBooksPaginated(int page, int size) {
        return l1.findAll(PageRequest.of(page, size));
    }
}
