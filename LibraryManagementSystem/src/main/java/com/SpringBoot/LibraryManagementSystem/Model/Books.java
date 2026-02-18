package com.SpringBoot.LibraryManagementSystem.Model;

import jakarta.annotation.Generated;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Books {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int isbn;
    private String title;
    private String author;
    private String genereStatus;

    public Books() {}

    public Books(int isbn, String title, String author, String genereStatus) {
        this.isbn = isbn;
        this.title = title;
        this.author = author;
        this.genereStatus = genereStatus;
    }

    public int getIsbn() { return isbn; }
    public void setIsbn(int isbn) { this.isbn = isbn; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }

    public String getGenereStatus() { return genereStatus; }
    public void setGenereStatus(String genereStatus) { this.genereStatus = genereStatus; }
}
