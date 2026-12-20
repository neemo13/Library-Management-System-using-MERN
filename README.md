# Library Management System

A full-stack MERN application for managing a digital book collection. Users can authenticate and manage library records through a responsive web interface.

## Features

- **Authentication:** User login with password hashing and JWT-based authentication.
- **Book management:** Create, view, update, and delete book records.
- **Search:** Search books by title and author.
- **Dashboard statistics:** View total books, unique authors, and average book price.
- **Responsive interface:** React-based interface for desktop and mobile screens.
- **User feedback:** Loading states, error handling, empty states, and toast notifications.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| API communication | Axios |
| Routing | React Router |

## Project Structure

    Library-Management-System-using-MERN/
    ├── Backend/
    │   ├── config/
    │   │   └── db.js
    │   ├── controllers/
    │   │   ├── authcontroller.js
    │   │   └── bookController.js
    │   ├── middleware/
    │   │   └── authMiddleware.js
    │   ├── models/
    │   │   ├── Book.js
    │   │   └── User.js
    │   ├── routes/
    │   │   ├── authroutes.js
    │   │   └── bookRoutes.js
    │   ├── server.js
    │   └── package.json
    │
    ├── Frontend/
    │   ├── src/
    │   │   ├── api/
    │   │   ├── components/
    │   │   ├── context/
    │   │   ├── pages/
    │   │   ├── routes/
    │   │   └── services/
    │   └── package.json
    │
    ├── screenshots/
    │   ├── login.jpg
    │   ├── dashboard.jpg
    │   └── book.jpg
    │
    ├── .gitignore
    ├── LICENSE
    └── README.md

## Prerequisites

- Node.js and npm
- MongoDB Atlas account or another MongoDB instance
- Git

## Installation and Setup

### 1. Clone the repository

    git clone https://github.com/neemo13/Library-Management-System-using-MERN.git
    cd Library-Management-System-using-MERN

### 2. Configure the backend

    cd Backend
    npm install

Create a `.env` file inside the `Backend` directory:

    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_secure_random_secret

Use your own MongoDB connection string and a secure random JWT secret. Do not commit your `.env` file or expose database credentials.

Start the backend:

    npm run dev

The backend runs at `http://localhost:5000`.

### 3. Configure the frontend

Open another terminal from the project root:

    cd Frontend
    npm install

Create a `.env` file inside the `Frontend` directory:

    VITE_API_BASE_URL=http://localhost:5000

Start the frontend:

    npm run dev

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |

### Books

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/books` | Retrieve books |
| POST | `/api/books` | Add a book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

Book endpoints require a valid JWT bearer token.

## Book Data Model

Each book contains:

- Title
- Author
- Published year
- Price

## Testing Performed

The application was run locally with MongoDB Atlas. The following workflows were manually tested:

- Backend and database connection
- User registration through the API
- User login and JWT authentication
- Adding a book
- Editing a book
- Searching for books
- Deleting a book

These were manual functional checks; automated test coverage has not yet been implemented.

## Screenshots

### Login Page

![Login Page](screenshots/login.jpg)

### Dashboard

![Dashboard](screenshots/dashboard.jpg)

### Book Management

![Book Management](screenshots/book.jpg)

## CodeZero-Assisted Development

CodeZero was used as an AI-assisted code review tool to analyze the existing Library Management System. The following activities were performed on December 20, 2026.

### Activity 1: Architecture Analysis

**Objective:** Understand the application architecture and the flow of data between the frontend, backend, and database.

**Prompt:** Analyze the MERN architecture, frontend-backend communication, JWT authentication, and book CRUD workflow.

**Findings:**

- Identified the MongoDB models and Express API structure.
- Traced Axios requests from React to backend API endpoints.
- Reviewed JWT-based authentication and protected routes.
- Mapped book creation, retrieval, updating, and deletion.

**Outcome:** Obtained a clear overview of the existing application architecture and its major components.

### Activity 2: Security Review

**Objective:** Identify potential security weaknesses in authentication, authorization, and API handling.

**Prompt:** Review JWT authentication, password hashing, environment variables, protected routes, input validation, and CORS configuration.

**Findings:**

- Identified missing login rate limiting.
- Reviewed JWT storage in browser localStorage.
- Identified opportunities to improve server-side validation.
- Reviewed token expiration and revocation limitations.
- Confirmed environment files were ignored by Git and were not tracked in the repository.

**Outcome:** Identified security improvements and documented recommended mitigations.

### Activity 3: Reliability and Testing Review

**Objective:** Identify edge cases and gaps in backend error handling and frontend reliability.

**Prompt:** Review authentication and book management workflows, API errors, ObjectId handling, request validation, frontend states, and missing automated tests.

**Findings:**

- Identified invalid MongoDB ObjectId handling issues.
- Reviewed empty and partial update requests.
- Identified incomplete server-side validation.
- Reviewed malformed authentication requests.
- Identified missing automated test coverage.
- Reviewed frontend loading, error, and empty states.

**Outcome:** Created a list of recommended reliability improvements and high-priority test cases.

### Scope of AI Assistance

CodeZero was used for codebase analysis and recommendations. These three review activities did not automatically modify project files. Findings were reviewed separately, and no suggested change is claimed as implemented unless independently verified.

## Future Improvements

- Frontend registration page
- Automated backend and frontend tests
- Pagination and sorting
- Improved input validation and error handling
- Book borrowing and return workflows

---

**Project:** Library Management System  
**Architecture:** MERN Stack  
**Status:** Locally running; core authentication and book-management workflows manually tested.
