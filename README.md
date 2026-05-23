# Secure Ticketing & Support System - Backend

A secure and scalable backend API for the Secure Ticketing & Support System built using Node.js, Express.js, MongoDB, and JWT Authentication.

---

# Features

- JWT Authentication
- User Registration & Login
- Role-Based Authorization
- Ticket Creation & Management
- Admin Ticket Management
- Password Hashing using bcrypt
- RESTful APIs
- Centralized Error Handling
- MongoDB Database
- Secure Middleware Implementation

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

---

# Folder Structure

```bash
src/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── utils/
├── validations/
├── app.js
└── server.js
```

---

# Installation

## 1. Clone Repository

```bash
git clone 
```

---

## 2. Move to Project Folder

```bash
cd secure-ticketing-support-system-backend
```

---

## 3. Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in root folder.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/support-ticket-system
JWT_SECRET=supersecretjwtkey
```

---

# Run Backend Server

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

---

# Backend Running URL

```bash
http://localhost:5000
```

---

# API Base URL

```bash
http://localhost:5000/api
```

---

# API Endpoints

## Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |

---

## Ticket APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tickets/create | Create Ticket |
| GET | /api/tickets/my-tickets | Get User Tickets |
| GET | /api/tickets/all | Admin Get All Tickets |
| PUT | /api/tickets/update/:id | Update Ticket Status |

---

# Authentication Flow

1. Register User
2. Login User
3. Receive JWT Token
4. Send Token in Authorization Header

Example:

```bash
Authorization: Bearer YOUR_TOKEN
```

---

# Admin Credentials

```bash
Email: admin@gmail.com
Password: admin123
```

---

# Security Features

- JWT Authentication
- Password Hashing
- Protected Routes
- Role-Based Authorization
- Input Validation
- Secure Middleware

---

# API Testing

Use:

- Postman
- Thunder Client

---

# Future Improvements

- File Uploads
- Email Notifications
- Dashboard Analytics
- Pagination
- Search & Filters
- Ticket Comments
- Refresh Tokens

---

# Author

Sanjay Kumar