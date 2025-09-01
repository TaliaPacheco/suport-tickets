# Support Tickets API

A simple Node.js API for managing support tickets. This project was created as a study project to practice Node.js and RESTful API concepts.

## Features

- Create support tickets
- List all tickets
- Update ticket details
- Close tickets with solution
- JSON-based database for simplicity

## API Endpoints

- `POST /tickets` - Create a new ticket
- `GET /tickets` - List all tickets
- `PUT /tickets/:id` - Update ticket details
- `PATCH /tickets/:id/close` - Close a ticket with solution

## Technologies

- Node.js
- Native HTTP module
- File system for data persistence
- JSON for data storage

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the server:
   ```bash
   npm start
   ```

## Project Structure

```
src/
├── controllers/    # Route controllers
├── database/      # Database management
├── middlewares/   # Request middlewares
├── routes/        # Route definitions
└── utils/         # Utility functions
```
