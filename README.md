Library Management System

Project Overview

The Library Management System is a full-stack web application designed to digitalize and automate library operations such as managing books, users, issuing books, returning books, and tracking records.
The system eliminates manual work, reduces errors, and improves efficiency in managing library resources.

Problem Statement
Traditional libraries often face issues such as:
* Manual record maintenance in registers
* Difficulty tracking issued and returned books
* Data inconsistency and duplication
* Time-consuming search for books or users
* No real-time availability status of books
* Risk of losing records or misplacing data

Because of these problems, library management becomes slow, inaccurate, and inefficient.

Proposed Solution

To solve these issues, we developed a web-based Library Management System that:

* Stores all data in a centralized database
* Allows librarians to add, update, delete books easily
* Tracks book issue/return automatically
* Maintains student/member records
* Provides quick search functionality
* Shows real-time availability of books
* Generates accurate records without duplication

This system improves efficiency, accuracy, and accessibility of library data.

Technologies Used

Backend

* Java
* Spring Boot
* Spring MVC
* REST APIs
* Hibernate / JPA
* Microservices Architecture (if used)

Frontend

* HTML
* CSS
* JavaScript
* Bootstrap
* React.js (if used)

Database

* MySQL

Tools & Platforms

* Git & GitHub
* Postman (API testing)
* VS Code /  Eclipse

System Architecture

The project follows a **3-Layer Architecture**:

1. Presentation Layer (Frontend UI)
2. Application Layer (Backend APIs / Business Logic)
3. Data Layer (Database)

Architecture Diagram
        User (Admin / Student)
                │
                ▼
        Frontend (React)
                │
                ▼
        Spring Boot REST Controllers
                │
                ▼
        Service Layer (Business Logic)
                │
                ▼
        Repository Layer (JPA/Hibernate)
                │
                ▼
              MySQL Database
Database Schema

Books Table

| Column Name | Type     | Description               |
| ----------- | -------- | ------------------------- |
| book_id     | INT (PK) | Unique book ID            |
| title       | VARCHAR  | Book name                 |
| author      | VARCHAR  | Author name               |
| category    | VARCHAR  | Book category             |
| quantity    | INT      | Number of books available |

Users Table

| Column Name | Type     | Description    |
| ----------- | -------- | -------------- |
| user_id     | INT (PK) | Unique user ID |
| name        | VARCHAR  | User name      |
| email       | VARCHAR  | Email ID       |
| phone       | VARCHAR  | Contact number |


How We Solved the Problem (Step-by-Step)

Step 1 — Requirement Analysis

Identified problems in manual library systems and defined system requirements.

Step 2 — Database Design

Created tables for books, users, and issue records with proper relationships.

Step 3 — Backend Development
Created REST APIs for:

  * Add book
  * Issue book
  * Return book
  * Get records
  Implemented business logic using service layer.
Step 4 — Frontend Development

* Designed UI for managing books and users.
* Connected frontend with backend APIs.

Step 5 — Testing

* Tested APIs using Postman.
* Verified database operations.
* Ensured issue/return logic works correctly.

Step 6 — Deployment & Version Control

* Uploaded project to GitHub
* Ensured stable and reusable code structure

Accuracy & Outcomes

✔ Reduced manual errors by storing data digitally
✔ Faster book search and record retrieval
✔ Real-time availability tracking
✔ Improved data consistency
✔ Secure and structured storage of information
✔ Easy maintenance and scalability

Future Enhancements

* Login & authentication system
* Fine calculation for late returns
* Email notifications
* Role-based access (Admin/User)
* Dashboard with analytics
* Cloud deployment

