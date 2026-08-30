# Student Task Manager

A beginner-friendly full-stack project that demonstrates the flow:

Angular Frontend -> native fetch() -> Node.js + Express -> REST API -> Mongoose -> MongoDB -> JSON -> Angular UI

## 1. Project overview
This project is a simple student task manager for college bootcamp students. It allows you to:
- create tasks
- view all tasks
- update task details
- delete tasks

The application keeps the frontend simple and beginner-friendly and uses plain Angular NgModule architecture without standalone components, services, or Angular HttpClient.

## 2. Technology stack
- Angular (NgModule-based)
- TypeScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- native browser fetch()

## 3. Prerequisites
Before running the project, make sure you have:
- Node.js installed
- npm installed
- MongoDB running locally or a MongoDB connection string available
- Angular CLI available in the frontend project

## 4. Installation
From the project root:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## 5. Backend setup
Create or update the `backend/.env` file with a valid MongoDB connection string:

```env
MONGO_URI=mongodb://localhost:27017/bootcampDB
```

Replace the example URI with your own local or cloud MongoDB connection string.

## 6. Frontend setup
The Angular frontend is already set up as an NgModule-based app. It uses native `fetch()` to call the Node/Express API.

To start the frontend from the project root:

```bash
cd frontend
npm start
```

## 7. How to run backend
From the backend folder:

```bash
cd backend
npm start
```

The server runs on:

```text
http://localhost:3000
```

## 8. How to run frontend
From the frontend folder:

```bash
cd frontend
npm start
```

The Angular app runs on:

```text
http://localhost:4200
```

## 9. API endpoints
### Create task
```http
POST /api/tasks
Content-Type: application/json
```

Example body:
```json
{
  "title": "Complete assignment",
  "description": "Finish the Node.js exercise",
  "status": "pending"
}
```

### Get all tasks
```http
GET /api/tasks
```

### Update task
```http
PUT /api/tasks/:id
Content-Type: application/json
```

### Delete task
```http
DELETE /api/tasks/:id
```

## 10. Basic architecture
```text
frontend (Angular NgModule app)
    ↓ native fetch()
backend (Express API)
    ↓ Mongoose
MongoDB
    ↓ JSON response
Angular UI
```

## 11. Troubleshooting
### Backend not running
- Check whether MongoDB is available.
- Verify `backend/.env` contains a valid `MONGO_URI` value.
- Run the backend again with `npm start`.

### Frontend cannot connect to backend
- Confirm the backend is running on port 3000.
- Ensure the Angular app is calling `http://localhost:3000/api/tasks`.
- Check the browser console for fetch errors.

### CORS issues
- The backend uses CORS for `http://localhost:4200`.
- If Angular cannot connect, confirm the frontend is running on port 4200.

### Empty task list
- Verify there are tasks in MongoDB.
- Make sure the MongoDB connection is active.

### Invalid task IDs
- The API validates MongoDB ObjectIds and returns a readable error if the ID is invalid.

## Notes
- This project intentionally keeps the architecture simple for beginners.
- It avoids standalone Angular components, complex state management, and advanced backend patterns.
