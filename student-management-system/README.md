# Student Management System — MERN Stack

A full-stack web application built with MongoDB, Express.js, React, and Node.js.

## Features
- User Authentication (Signup & Login with JWT)
- Add, View, Edit, Delete students (Full CRUD)
- Protected routes — only logged-in users can access the dashboard
- MongoDB database with Mongoose ORM
- Clean, minimal UI with React

---

## Project Structure

```
student-management-system/
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js   ← checks JWT token
│   ├── models/
│   │   ├── User.js             ← user schema
│   │   └── Student.js          ← student schema
│   ├── routes/
│   │   ├── authRoutes.js       ← /api/auth/login, /api/auth/signup
│   │   └── studentRoutes.js    ← /api/students (CRUD)
│   ├── .env.example            ← copy this to .env and fill in values
│   ├── package.json
│   └── server.js               ← entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── Dashboard.js
    │   │   ├── AddStudent.js
    │   │   └── EditStudent.js
    │   ├── api.js              ← axios instance with auth token
    │   ├── App.js              ← routes
    │   ├── index.js
    │   └── index.css
    └── package.json
```

---

## Step 1 — Setup MongoDB Atlas (free cloud database)

1. Go to https://mongodb.com/atlas and create a free account
2. Create a free cluster (M0)
3. Go to **Database Access** → Add a database user with username and password
4. Go to **Network Access** → Add IP Address → Allow access from anywhere (0.0.0.0/0)
5. Go to **Clusters** → Connect → Connect your application → Copy the connection string
6. It looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/`

---

## Step 2 — Run the Backend locally

```bash
cd backend
npm install
```

Create a `.env` file (copy from `.env.example`):
```
PORT=5000
MONGO_URI=mongodb+srv://your_user:your_password@cluster0.xxxxx.mongodb.net/studentDB?retryWrites=true&w=majority
JWT_SECRET=any_long_random_string_here
```

Start the server:
```bash
node server.js
```
You should see: `MongoDB connected` and `Server running on port 5000`

---

## Step 3 — Run the Frontend locally

Open a new terminal:
```bash
cd frontend
npm install
npm start
```

The app opens at http://localhost:3000

---

## Step 4 — Deploy Backend on Render (free)

1. Push your code to GitHub (see below)
2. Go to https://render.com and sign up with GitHub
3. Click **New → Web Service**
4. Connect your GitHub repo
5. Set:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `node server.js`
6. Under **Environment Variables**, add:
   - `MONGO_URI` = your MongoDB connection string
   - `JWT_SECRET` = your secret key
7. Click **Create Web Service**
8. Copy the live URL (e.g. `https://your-app.onrender.com`)

---

## Step 5 — Update Frontend API URL

Create a `.env` file inside the `frontend/` folder:
```
REACT_APP_API_URL=https://your-app.onrender.com/api
```

---

## Step 6 — Deploy Frontend on Vercel (free)

1. Go to https://vercel.com and sign up with GitHub
2. Click **New Project** → Import your GitHub repo
3. Set Root Directory to `frontend`
4. Under **Environment Variables**, add:
   - `REACT_APP_API_URL` = your Render backend URL + `/api`
5. Click **Deploy**
6. Your live URL is ready!

---

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit — Student Management System"
git branch -M main
git remote add origin https://github.com/your-username/student-management-system.git
git push -u origin main
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/signup | No | Register new user |
| POST | /api/auth/login | No | Login, returns JWT |
| GET | /api/students | Yes | Get all students |
| POST | /api/students | Yes | Add new student |
| GET | /api/students/:id | Yes | Get one student |
| PUT | /api/students/:id | Yes | Update student |
| DELETE | /api/students/:id | Yes | Delete student |
