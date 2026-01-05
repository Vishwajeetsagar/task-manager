# Task Manager Application

A full-stack Task Manager application built with Spring Boot (Backend) and React (Frontend). This project demonstrates a simple yet effective way to manage tasks with CRUD operations.

**Created with the help of Gemini AI.**

## Features

*   **Create Tasks:** Add new tasks with a title, description, status, and due date.
*   **Read Tasks:** View a list of all tasks with their current status.
*   **Update Tasks:** Edit existing task details.
*   **Delete Tasks:** Remove tasks that are no longer needed.
*   **Status Tracking:** Mark tasks as PENDING or COMPLETED.

## Tech Stack

### Backend
*   **Java:** 17+
*   **Spring Boot:** 3.x
*   **Spring Data JPA:** For database interactions.
*   **H2 Database:** In-memory database for development.
*   **Lombok:** To reduce boilerplate code.

### Frontend
*   **React:** 18
*   **Bootstrap:** For styling and responsive design.
*   **Axios:** For making HTTP requests.
*   **React Router:** For navigation.

## Getting Started

### Prerequisites
*   Java Development Kit (JDK) 17 or higher
*   Node.js and npm

### Running the Backend
1.  Navigate to the project root directory.
2.  Run the Spring Boot application:
    ```bash
    ./mvnw spring-boot:run
    ```
    The backend server will start at `http://localhost:8080`.

### Running the Frontend
1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the React development server:
    ```bash
    npm start
    ```
    The frontend application will open at `http://localhost:3000`.

## API Endpoints

*   `GET /api/tasks` - Get all tasks
*   `GET /api/tasks/{id}` - Get a task by ID
*   `POST /api/tasks` - Create a new task
*   `PUT /api/tasks/{id}` - Update a task
*   `DELETE /api/tasks/{id}` - Delete a task

## License

This project is open source and available under the [MIT License](LICENSE).
