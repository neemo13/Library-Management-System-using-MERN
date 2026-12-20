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

```text
library-management-system/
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
└── README.md
```

## Prerequisites

- Node.js and npm
- MongoDB Atlas account or another MongoDB instance
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd library-management-system
```

### 2. Configure the backend

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Do not commit your `.env` file or expose database credentials.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Configure the frontend

Open another terminal:

```bash
cd Frontend
npm install
```

Create a `.env` file inside `Frontend`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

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

The application was run locally with MongoDB Atlas and the following workflows were manually tested:

- Backend and database connection
- User registration through the API
- User login and JWT authentication
- Adding a book
- Editing a book
- Searching for books
- Deleting a book

## Screenshots

Add screenshots of the actual running application in a `screenshots/` directory and link them here.

Suggested screenshots:

1. Login page
2. Books dashboard
3. Add book form
4. Edit book form
5. Search results

## Development Notes

Document the actual development activities completed using the Code0 VS Code extension for this assessment. Include the prompts or tasks, the changes made, and how each change was verified.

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

## Screenshots

### Login Page
![Login Page](screenshots/login.jpg)

### Dashboard
![Dashboard](screenshots/dashboard.jpg)

### Book Management
![Book Management](screenshots/book.jpg)