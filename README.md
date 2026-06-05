# Task Management API

A simple REST API built with Node.js, Express.js, and MongoDB for managing users and tasks.

## Features

* Create User
* Get All Users
* Create Task
* Get All Tasks
* Update Task
* Delete Task
* Get Tasks by User

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd task-management-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

Start the development server:

```bash
npm run start
```

Server will run on:

```text
http://localhost:3000
```

## API Endpoints

### Users

| Method | Endpoint         | Description    |
| ------ | ---------------- | -------------- |
| POST   | /users           | Create User    |
| GET    | /users           | Get All Users  |
| GET    | /users/:id       | Get User Tasks |

### Tasks

| Method | Endpoint   | Description   |
| ------ | ---------- | ------------- |
| POST   | /tasks     | Create Task   |
| GET    | /tasks     | Get All Tasks |
| PUT    | /tasks/:id | Update Task   |
| DELETE | /tasks/:id | Delete Task   |

Assumptions:
1. Each task belongs to one user.
2. Email is unique.
3. User must exist before task creation.
4. Environment variables are stored in .env.

## Author

Digvijaysinh Vaghela
