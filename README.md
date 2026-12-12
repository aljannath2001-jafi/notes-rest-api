# Notes REST API

## Project Overview
A REST API built using Node.js and Express.js to manage notes through CRUD operations using an in-memory array.

## Assignment Details
- Learner: Jannath Firthouse A
- Batch: AFD-AF-B49
- Phase: 4 – Backend
- Assignment: 6
- Session: Week 15 – Session 45

## Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman
- Git and GitHub

## Features
- Retrieve all notes
- Retrieve a single note by ID
- Create new notes
- Update existing notes
- Delete notes
- Unique ID generation using Date.now()
- Request body validation
- 404 error handling
- Modular routes and controllers

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/notes | Retrieve all notes |
| GET | /api/notes/:id | Retrieve a single note |
| POST | /api/notes | Create a new note |
| PUT | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

## Installation and Setup

1. Clone the GitHub repository.
2. Run `npm install`.
3. Run `npm start`.
4. Access the API at http://localhost:5002/api/notes.

## HTTP Status Codes

- 200 OK
- 201 Created
- 400 Bad Request
- 404 Not Found

## Postman Testing

Postman testing screenshots are available in the screenshots folder.

## Data Storage

Notes are stored in an in-memory array. Changes are reset when the server restarts.

## Author

Jannath Firthouse A