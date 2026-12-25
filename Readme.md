# Job Tracker — Full-Stack MERN Application

A full-stack personal job and internship application tracker built with the **MERN stack** and **Tailwind CSS v4**. Designed to help job seekers organize applications, track real-time status metrics, and search, filter, or sort opportunities from a single dashboard.

🔗 **Live Demo:** [https://enchanting-swan-a5b209.netlify.app](https://enchanting-swan-a5b209.netlify.app)

> **Note:** The backend is hosted on Render's free tier, so the first request after inactivity may take 30–50 seconds to wake up the server.

---

## Screenshots

<!-- Upload screenshots to a `/screenshots` folder or paste GitHub issue image URLs here -->
| Landing Page | Dashboard |
| :---: | :---: |
| ![Landing Page](./screenshots/landing.png) | ![Dashboard](./screenshots/dashboard.png) |

---

## Features

### Authentication & Security
- **JWT Authentication via HTTP-Only Cookies:** Tokens are stored in `httpOnly` cookies rather than `localStorage` to mitigate XSS risks.
- **Production Cross-Origin Session Handling:** Configured with `trust proxy`, `sameSite: "none"`, `secure: true`, and dynamic CORS origin verification.
- **Route Protection:** Client-side `ProtectedRoute` guards and backend auth middleware ensure per-user data isolation (`createdBy` ObjectId scoping).
- **Persistent Sessions:** Automatically validates user sessions on page reload via `GET /api/auth/me`.

### Application Management (Full CRUD)
- **Dashboard Analytics:** Live `StatsCards` displaying total applications and counts by status.
- **Add, Edit & Delete:** Clean modal-based `ApplicationForm` with validation and instant UI updates.
- **Search, Filter & Sort:** Filter applications by status, search by company/role, and sort dynamically (`newest`, `oldest`, `company`, `role`).
- **Status Badges:** Color-coded status indicators on each application card for quick scanning.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS v4, React Router, Context API, Axios |
| **Backend** | Node.js, Express.js, JWT (`jsonwebtoken`), `bcryptjs`, `cookie-parser`, `cors` |
| **Database** | MongoDB Atlas, Mongoose |
| **Deployment** | Netlify (Frontend), Render (Backend), GitHub CI/CD |

---

## Project Structure

```text
job-tracker/
├── backend/
│   ├── config/          # MongoDB connection setup
│   ├── controllers/     # Auth & Application route logic
│   ├── middleware/      # JWT authentication & error handling
│   ├── models/          # Mongoose schemas (User, Application)
│   ├── routes/          # Express API routes
│   └── server.js        # Entry point, CORS & Express config
│
└── frontend/
    ├── public/          # Static assets & Netlify _redirects
    └── src/
        ├── api/         # Axios instance with credentials & baseURL
        ├── components/  # StatsCards, FilterBar, ApplicationCard, ApplicationForm, ProtectedRoute
        ├── context/     # AuthContext for global session state
        ├── pages/       # Landing, Login, Register, Dashboard
        └── App.jsx      # Route definitions
```

---

## API Reference

### Auth Routes (`/api/auth`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Register a new user and set auth cookie | Public |
| `POST` | `/login` | Authenticate user and set auth cookie | Public |
| `GET` | `/me` | Verify cookie and return current user | Private |
| `POST` | `/logout` | Clear auth cookie | Private |

### Application Routes (`/api/applications`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Get logged-in user's applications (supports search, filter & sort query params) | Private |
| `POST` | `/` | Create a new job application | Private |
| `PUT` | `/:id` | Update an existing application | Private |
| `DELETE` | `/:id` | Delete an application | Private |

---

## Local Setup

### 1. Clone the Repository
```bash
git clone [https://github.com/](https://github.com/)<your-github-username>/job-tracker.git
cd job-tracker
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/`:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```
Create a `.env` file inside `frontend/`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start the Vite dev server:
```bash
npm run dev
```

---

## Demo Account (Optional)

> To test without registering a new account, use:
> - **Email:** `demo@example.com`
> - **Password:** `demo1234`

---

## Author

**Himanshu Choudhary**
