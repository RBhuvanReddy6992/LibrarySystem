package com.SpringBoot.LibraryManagementSystem.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.SpringBoot.LibraryManagementSystem.Model.Books;
import com.SpringBoot.LibraryManagementSystem.Model.User;

public interface Library extends JpaRepository<Books,Integer> {

	
	@Query("select b from Books b where b.isbn=:isbn")
	Books getBook(@Param("isbn") int isbn);

	Books findByTitle(String title);
	

	
}
