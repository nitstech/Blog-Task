# 🚀 Blog Task – Full Stack MERN Application

## 📌 Overview

This is a full-stack blog application built using the MERN stack. It allows users to create, read, update, and delete blog posts with authentication and structured backend APIs.

The project demonstrates real-world backend architecture, API handling, and frontend integration.

---

## 🧠 Tech Stack

### 🔹 Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Middleware (Auth, Error Handling)

### 🔹 Frontend

* React.js
* Axios (API calls)
* Component-based architecture

---

## ✨ Features

* 🔐 User Authentication (Login/Register)
* 📝 Create Blog Posts
* 📖 Read All Blogs
* ✏️ Update Blog Posts
* ❌ Delete Blog Posts
* 💬 Comment System (if implemented)
* 🔄 RESTful API structure
* 📦 Modular code (routes, models, middleware)

---

## 📁 Project Structure

```
BLOG-TASK/
│
├── backend/
│   ├── src/
│   │   ├── models/        # Mongoose schemas
│   │   ├── routes/        # API routes (auth, post, comment)
│   │   ├── middleware/    # Authentication middleware
│   │
│   ├── app.js             # Express app config
│   ├── server.js          # Entry point
│   ├── package.json
│   └── .env               # Environment variables (ignored)
│
├── frontend/
│   ├── src/               # React components
│   ├── public/
│   ├── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### 🔹 1. Clone the repository

```bash
git clone https://github.com/nitstech/Blog-Task.git
cd Blog-Task
```

---

### 🔹 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm start
```

---

### 🔹 3. Setup Frontend

```bash
cd frontend
npm install
npm start
```

---

## 🔗 API Endpoints (Sample)

| Method | Endpoint       | Description         |
| ------ | -------------- | ------------------- |
| POST   | /api/auth      | Register/Login user |
| GET    | /api/posts     | Get all posts       |
| POST   | /api/posts     | Create post         |
| PUT    | /api/posts/:id | Update post         |
| DELETE | /api/posts/:id | Delete post         |

---

## 🧩 Key Learnings

* Backend architecture using MVC pattern
* Secure authentication with JWT
* REST API design
* Handling environment variables securely
* Full-stack integration (React + Node)

---

## 🚀 Future Improvements

* 🌐 Deployment (Render / Vercel)
* ❤️ Like & Share feature
* 📸 Image upload (Cloudinary)
* 🔍 Search & filter blogs
* 🧑‍💼 User profile dashboard

---

## 👨‍💻 Author

**Nitesh Gupta**
🔗 GitHub: https://github.com/nitstech

---

## ⭐ If you like this project

Give it a star ⭐ on GitHub and support the work!
