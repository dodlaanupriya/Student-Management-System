# Student Management System

A simple and user-friendly Student Management System developed using Angular and Spring Boot. This application helps manage student records with features to add, view, search, edit, and delete student details.

## Project Overview

The Student Management System provides a dashboard to display the total number of registered students and a student management page to perform CRUD operations.

The Angular frontend communicates with a Spring Boot REST API, which stores student records in a PostgreSQL database.

## Technologies Used

**Frontend**
- Angular
- TypeScript
- HTML5
- CSS3
- Node.js
- Angular CLI

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- Maven
- PostgreSQL

## Features

- **Dashboard:** Displays the total number of registered students.
- **Add Student:** Register new students with their details.
- **View Students:** Display student records in a table.
- **Search Student:** Search by name, email, or course.
- **Edit Student:** Update existing student information.
- **Delete Student:** Remove student records with confirmation.
- **Form Validation:** Validates student details, including email and age.
- **Database Storage:** Stores student records in PostgreSQL.

## Student Details

Each student record contains:
- Student ID
- Full Name
- Email
- Course
- Age

## Installation and Setup

### Frontend

1. Clone the repository:

   ```bash
   git clone https://github.com/dodlaanupriya/Student-Management-System.git
   ```

2. Navigate to the project folder:

   ```bash
   cd Student-Management-System
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Run the Angular application:

   ```bash
   ng serve -o
   ```

5. Open `http://localhost:4200` in your browser.

### Backend

The backend is available in a separate repository:

[Student Management API](https://github.com/dodlaanupriya/student-management-api)

Configure the PostgreSQL database and the `DB_PASSWORD` environment variable before starting the Spring Boot application.

The backend runs on `http://localhost:8081`.

## API Endpoints

| Method | Endpoint | Operation |
|---|---|---|
| POST | `/api/students` | Add student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| PUT | `/api/students/{id}` | Update student |
| DELETE | `/api/students/{id}` | Delete student |

## Future Enhancements

- Implement user authentication.
- Add more student management features.
- Improve dashboard analytics.