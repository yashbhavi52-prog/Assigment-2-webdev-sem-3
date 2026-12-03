# Student Management API

A RESTful Student Management API built using **Node.js** and **Express.js**. This project performs CRUD operations on student records using an in-memory JavaScript array.

## Features

- Get all students
- Get a student by ID
- Add a new student
- Update student details
- Delete a student
- Custom Logger Middleware
- Modular Routing
- Error handling with appropriate HTTP status codes

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman

## Project Structure

```text
Student-Management-API/
│
├── data/
│   └── students.js
│
├── middleware/
│   └── logger.js
│
├── routes/
│   └── studentRoutes.js
│
├── app.js
└── package.json
```

## Installation and Setup

1. Navigate to the project folder:

```bash
cd Student-Management-API
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The server runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get student by ID |
| POST | `/students` | Add a new student |
| PUT | `/students/:id` | Update student |
| DELETE | `/students/:id` | Delete student |

## Sample Request

**POST** `/students`

```json
{
  "name": "Neha",
  "course": "BTech"
}
```

## HTTP Status Codes

- `200` – OK
- `201` – Created
- `400` – Bad Request
- `404` – Not Found

## Middleware

- **Logger Middleware:** Logs the HTTP method, request URL, and timestamp for incoming requests.

## Data Storage

Student records are stored in an in-memory JavaScript array. No external database is used. Data resets when the server restarts.

## Testing

All API endpoints can be tested using Postman.

