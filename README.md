# Swap Shelf

## Project summary
Swap Shelf is a full-stack web app where readers share books they want to swap. Users can browse books, search by title or author, filter by category and sort the list. Registered users can log in and add, edit and delete their own books. Only the owner of a book can change or delete it.

## Technologies used
- Frontend: React (functional components and hooks), React Router, Vite
- Backend: Node.js, Express
- Database: MongoDB Atlas with Mongoose
- Authentication:We use session-based authentication with cookies; passwords are hashed with bcrypt.
- Deployment: Render (Static Site for the client, Web Service for the API)

## Local setup
Requirements: Node.js and Git.

1. Clone the repository:
   git clone https://github.com/kawther-cmd/swapshelf2005.git
2. Client (main folder):
   npm install then npm run dev (opens at http://localhost:5173)
3. Server:
   cd server, then npm install
   Create server/.env (see the variables below), then npm run dev (runs at http://localhost:5000)
4. Optional, once only: node seed.js in the server folder loads the sample books. It deletes existing books first.

## Environment variables
Server (server/.env, never committed):
| Name | Purpose |
|---|---|
| MONGO_URI | MongoDB Atlas connection string |
| PORT | Server port (5000) |
| SESSION_SECRET |Secret used for sessions |
| CLIENT_URL | Client URL allowed by CORS |

Client:
| Name | Purpose |
|---|---|
| VITE_API_URL | Base URL of the API |

See server/.env.example for the server names.

## Deployed URLs
- React client:https://swapshelf2005.vercel.app/
- API base URL:(https://swapshelf2005-api.onrender.com/api)
## Team and contributions
| Student | Contribution |
|---|---|
| [Name 1] | [e.g. structure, routing, login and registration pages] |
| [yasmeen khmayseh] |Milestone1: Mock data, BookCard, BookList and Home page with save feature.Milestone 2:authentication, sessions and owner-only authorization; deployment on Render and Vercel |
| [heba alkelani] | Milestone 1: search, category filter, sorting and responsive controls. Milestone 2: Express server, MongoDB connection with Mongoose, Book schema with owner field, CRUD routes, seed script |

AI assistance is declared in AI-USE.md.
