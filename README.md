<div align="center">

<img src="https://img.shields.io/badge/SwiftTalk-v1.0.0-6C63FF?style=for-the-badge&logo=rocketchat&logoColor=white" alt="SwiftTalk"/>

# SwiftTalk

**A premium, real-time chat application built with the MERN stack and Socket.IO.**

[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E.svg?style=flat-square)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-v14+-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4.x-010101?style=flat-square&logo=socket.io&logoColor=white)](https://socket.io)

[Overview](#overview) · [Screenshots](#screenshots) · [Features](#features) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [API Reference](#api-reference) · [Contributing](#contributing)

</div>

---

## Overview

SwiftTalk delivers a seamless, real-time messaging experience with a modern dark UI, fluid micro-animations, and a vibrant design system. Built on the MERN stack, it handles everything from secure JWT-based authentication to bi-directional WebSocket communication via Socket.IO.

---

## Screenshots

**Login Page**

![SwiftTalk Login Page](screenshot_login.png)

**Chat Interface**

![SwiftTalk Chat Interface](screenshot_chat.png)

---

## Demo

A short recording of SwiftTalk in action is available here: [demo.mp4](demo.mp4)

> GitHub does not inline `.mp4` files in README previews. Download or click the link above to watch the demo locally.

---

## Features

| Feature | Description |
|---|---|
| Real-Time Messaging | Instant message delivery via WebSockets (Socket.IO) |
| Secure Authentication | JWT-based login and registration with bcrypt password hashing |
| Modern Dark UI | High-energy interface with fluid CSS animations and glassmorphic elements |
| Global State Management | React Context API (`AuthContext` and `SocketContext`) |
| RESTful API | Structured backend for users, authentication, and message history |
| Responsive Design | Adapts smoothly across all screen sizes |

---

## Tech Stack

**Frontend**

- [React](https://react.dev) (via [Vite](https://vitejs.dev)) — UI framework
- Vanilla CSS — dark theme, custom animations, glassmorphic styling
- [Socket.IO Client](https://socket.io/docs/v4/client-api/) — real-time communication
- [React Router DOM](https://reactrouter.com) — client-side routing

**Backend**

- [Node.js](https://nodejs.org) & [Express.js](https://expressjs.com) — server and REST API
- [MongoDB](https://mongodb.com) & [Mongoose](https://mongoosejs.com) — database and ODM
- [Socket.IO](https://socket.io) — WebSocket server
- [JSON Web Tokens](https://jwt.io) & [bcrypt](https://github.com/kelektiv/node.bcrypt.js) — authentication and security
- [CORS](https://github.com/expressjs/cors) & [dotenv](https://github.com/motdotla/dotenv) — configuration

---

## Folder Structure

```
SwiftTalk/
│
├── backend/                        # Node.js + Express backend
│   ├── models/
│   │   ├── Message.js              # Mongoose schema for messages
│   │   └── User.js                 # Mongoose schema for users
│   ├── routes/
│   │   ├── auth.js                 # POST /api/auth/login, /register
│   │   ├── messages.js             # GET/POST /api/messages
│   │   └── users.js                # GET /api/users
│   ├── uploads/                    # Uploaded media and avatars
│   ├── server.js                   # Express app + Socket.IO entry point
│   ├── .env                        # Environment variables (not committed)
│   └── package.json
│
├── frontend/                       # React + Vite frontend
│   ├── public/                     # Static public assets
│   └── src/
│       ├── assets/                 # Images, icons, media
│       ├── context/
│       │   ├── AuthContext.jsx     # Authentication state and helpers
│       │   └── SocketContext.jsx   # WebSocket connection management
│       ├── pages/
│       │   ├── Chat.jsx            # Main real-time chat interface
│       │   ├── Login.jsx           # Login page
│       │   └── Register.jsx        # Registration page
│       ├── App.jsx                 # Root component and route definitions
│       ├── App.css                 # Component-level styles
│       ├── index.css               # Global styles, CSS variables, reset
│       └── main.jsx                # React DOM entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites

Ensure the following are installed on your machine:

- **Node.js** v14 or higher — [Download](https://nodejs.org)
- **npm** (bundled with Node.js)
- **MongoDB** — [Local](https://www.mongodb.com/try/download/community) or [Atlas (cloud)](https://cloud.mongodb.com)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/swifttalk.git
cd swifttalk
```

### 2. Configure and Run the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

> **Note:** Never commit your `.env` file. Add it to `.gitignore` if not already present.

Start the backend server:

```bash
# Production
npm start

# Development (with auto-reload via nodemon)
npm run dev
```

The API will be available at `http://localhost:5000`.

### 3. Configure and Run the Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

---

## API Reference

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| `POST` | `/api/auth/register` | Register a new user | No |
| `POST` | `/api/auth/login` | Log in and receive a JWT | No |
| `GET` | `/api/users` | Fetch all users | Yes |
| `GET` | `/api/messages/:userId` | Fetch message history with a user | Yes |
| `POST` | `/api/messages` | Send a new message | Yes |

> Protected routes require an `Authorization: Bearer <token>` header.

---

## Socket.IO Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `connection` | Server <- Client | Client connects to the socket server |
| `sendMessage` | Client -> Server | Client emits a new message |
| `receiveMessage` | Server -> Client | Server broadcasts message to the recipient |
| `disconnect` | Server <- Client | Client disconnects |

---

## Contributing

Contributions are welcome. Please follow these steps:

1. Fork the repository
2. Create a feature branch — `git checkout -b feature/your-feature-name`
3. Commit your changes — `git commit -m 'feat: add your feature'`
4. Push to your branch — `git push origin feature/your-feature-name`
5. Open a Pull Request

Please follow [Conventional Commits](https://www.conventionalcommits.org) for commit messages.

---

## License

This project is licensed under the [MIT License](LICENSE). You are free to use, modify, and distribute it with attribution.

---

<div align="center">

Made by [Your Name](https://github.com/your-username) — Star this repo if you found it helpful.

</div>
