# Task Mern

A full-stack MERN (MongoDB, Express, React, Node.js) task management application with JWT authentication, built as part of a Web Development course project.

## Features

- User registration and login with JWT authentication and bcrypt password hashing
- Protected routes - each user can only see, edit, and delete their own tasks
- Full task CRUD (create, read, update, delete)
- Mark tasks as completed
- Input validation on both backend (express-validator) and frontend
- Centralized error handling, HTTP request logging (morgan), and security headers (helmet)
- State management with Redux Toolkit and RTK Query (automatic caching and cache invalidation)
- Automated testing: 15 backend tests (Jest + Supertest) covering validation, authorization, and CRUD ownership; frontend component tests (Vitest + React Testing Library)

## Tech Stack

**Frontend:** React, React Router, Redux Toolkit, RTK Query, Vite, Vitest, React Testing Library

**Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, express-validator, morgan, helmet

**Testing:** Jest, Supertest (backend) · Vitest, React Testing Library (frontend)

## Live Demo

- Frontend: https://task-mern-frontend-six.vercel.app
- Backend API: https://task-mern-api-i90m.onrender.com

## Running Locally

### Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=8000
```

Then start the server:

```bash
npm run dev
```

### Frontend

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/` with:

```
VITE_API_URL=http://localhost:8000/api
```

Then start the dev server:

```bash
npm run dev
```

## Running Tests

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## Author

Denisa Përdedaj
