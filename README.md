# Event Registration System

## Overview

The Event Registration System is a backend REST API developed using **Node.js**, **Express.js**, and **MongoDB**. It allows users to create events, view available events, register participants, and manage registrations efficiently. This project demonstrates backend development concepts such as API design, database integration, routing, and CRUD operations.

## Features

- Create new events
- View all events
- View individual event details
- Register users for events
- Cancel registrations
- RESTful API architecture
- MongoDB database integration using Mongoose
- Environment variable support using dotenv
- CORS enabled for frontend integration

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- CORS

## Project Structure

```
event-registration/
│
├── models/
│   ├── Event.js
│   └── Registration.js
│
├── routes/
│   ├── events.js
│   └── registrations.js
│
├── .env
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/event-registration.git
```

### Open the project

```bash
cd event-registration
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
PORT=3000
MONGO_URI=your_mongodb_atlas_connection_string
```

### Run the server

```bash
node server.js
```

If everything is configured correctly, the terminal will display:

```
MongoDB connected
Server running on port 3000
```

The API will be available at:

```
http://localhost:3000
```

## API Endpoints

### Events

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/events | Retrieve all events |
| GET | /api/events/:id | Retrieve a single event |
| POST | /api/events | Create a new event |
| PUT | /api/events/:id | Update an event |
| DELETE | /api/events/:id | Delete an event |

### Registrations

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/registrations | Register for an event |
| GET | /api/registrations | View all registrations |
| DELETE | /api/registrations/:id | Cancel a registration |

## Database

This project uses **MongoDB Atlas** as the cloud database. All event and registration data is stored securely in MongoDB and managed using **Mongoose**.

## Future Enhancements

- User authentication with JWT
- Admin dashboard
- Email notifications
- Event search and filtering
- Pagination
- File upload support
- Input validation
- Deployment on Render or Railway

## Output

When the application starts successfully, the terminal displays:

```
MongoDB connected
Server running on port 3000
```