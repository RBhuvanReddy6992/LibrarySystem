package com.SpringBoot.LibraryManagementSystem.Controller;

import java.util.List ;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.SpringBoot.LibraryManagementSystem.Model.Books;
import com.SpringBoot.LibraryManagementSystem.Service.LibraryService;

@RestController
@RequestMapping("/api/library")
public class LibraryController {

    @Autowired
    private LibraryService ls;
    
    @GetMapping("/paginated")
    public Page<Books> getBooksPaginated(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        return ls.getBooksPaginated(page, size);
    }
    
    @GetMapping("/L")
    public String home() {
        return "Welcome to Library Management System!";
    }

    // Get all books
    @GetMapping
    public List<Books> getAllBooks() {
        return ls.getAllBooks();
    }

    // Get book by ISBN
    @GetMapping("/isbn/{isbn}")
    public Books getBookById(@PathVariable int isbn) {
        return ls.getBookById(isbn); 
    }

    // Get book by title
    @GetMapping("/title/{title}")
    public ResponseEntity<Books> getBookByTitle(@PathVariable String title) {
        Books b2 = ls.getBookByTitle(title);
        if (b2 == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(b2);
    }

    // Add a new book
    @PostMapping
    public ResponseEntity<Books> saveBook(@RequestBody Books book) {
        Books saved = ls.saveBook(book);
        return ResponseEntity.ok(saved);
    }
    @PostMapping("/batch")
    public ResponseEntity<List<Books>> saveBooks(@RequestBody List<Books> books) {
        List<Books> savedBooks = ls.saveBooks(books); 
        return ResponseEntity.ok(savedBooks);
    }

    // Update existing book
    @PutMapping("/isbn/{isbn}")
    public ResponseEntity<Books> updateBook(@PathVariable int isbn, @RequestBody Books b) {
        try {
            Books updatedBook = ls.updateBook(isbn, b);
            return ResponseEntity.ok(updatedBook);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Delete book by ISBN
    @DeleteMapping("/{isbn}")
    public ResponseEntity<Void> deleteBook(@PathVariable int isbn) {
    	 System.out.print("Hello");
        try {
            ls.deleteById(isbn);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
       
    }
}
