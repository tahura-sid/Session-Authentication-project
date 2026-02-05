# Session-Based Authentication (Express + EJS)

This is a beginner-friendly backend project that demonstrates **session-based authentication** using **Node.js, Express, express-session, and EJS**.

The project focuses on understanding how sessions, cookies, middleware, and login/logout flows work behind the scenes.

---

## 🚀 Features
- Login using session-based authentication
- Protected routes using custom middleware
- Session stored on server, session ID stored in cookies
- Login & logout functionality
- EJS-based server-side rendering
- Environment variables for sensitive data

---

## 🛠 Tech Stack
- Node.js
- Express.js
- express-session
- EJS
- dotenv

---

## 📂 Project Structure
.
├── index.js
├── middlewares.js
├── views/
│ ├── login.ejs
│ └── home.ejs
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
---

## ⚙️ Environment Variables
Create a `.env` file in the root directory:

```env
PORT=3000
SESSION_SECRET=your_session_secret_here