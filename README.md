# AI TaskFlow – Smart Task Management Application

AI TaskFlow is a full-stack task management application designed to help users organize their daily activities, track task progress, and improve productivity with AI-powered assistance.

The application provides secure user authentication, task management, progress tracking, and AI-generated task descriptions and subtasks.

## Features

- **User Authentication:** Secure registration and login using JWT and bcrypt password hashing.
- **Task Management:** Create, view, update, and delete tasks.
- **Task Prioritization:** Organize tasks by Low, Medium, and High priority.
- **Task Status:** Track Pending, In Progress, and Completed tasks.
- **Task Filtering:** Search tasks and filter by status and priority.
- **Sorting:** Sort tasks by creation date and due date.
- **Dashboard:** View task statistics and completion rate.
- **Subtask Tracking:** Create subtasks and monitor completion progress.
- **AI Integration:** Generate task descriptions and suggested subtasks using Google Gemini.
- **Responsive Interface:** Designed for desktop, tablet, and mobile devices.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router
- Lucide React

### Backend
- Node.js
- Express.js
- REST API
- JWT Authentication
- bcryptjs

### Database
- MongoDB
- Mongoose

### AI Integration
- Google Gemini API
- @google/genai

### Development Tools
- Visual Studio Code
- Git and GitHub
- Postman
- npm

## Project Structure

```text
AI-TaskFlow/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/bhargavreddylekkala/AI-TaskFlow.git
cd AI-TaskFlow
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/ai_taskflow
JWT_SECRET=your_secure_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Add your own MongoDB connection string, JWT secret, and Gemini API key.

Start the backend:

```bash
npm run dev
```

### 3. Configure the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend in your browser:

```text
http://localhost:5173
```

Backend API:

```text
http://localhost:5000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/profile` | Get authenticated user profile |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve tasks |
| GET | `/api/tasks/stats` | Get dashboard statistics |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### AI Assistance

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/ai/generate` | Generate task descriptions or subtasks |

Protected endpoints require a valid JWT access token in the Authorization header.

## Security

- Passwords are hashed using bcrypt.
- Authentication is implemented using JWT.
- Protected API routes validate authentication tokens.
- Environment variables are used for sensitive credentials.
- `.env` files are excluded from Git tracking.

## Future Improvements

- Email notifications for upcoming deadlines.
- Calendar integration.
- Advanced task analytics.
- Team collaboration and task sharing.

## Author

**Bhargav Reddy Lekkala**

GitHub: [bhargavreddylekkala](https://github.com/bhargavreddylekkala)

LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/lekkalabhargavreddy/)

---

Developed as a full-stack application to demonstrate frontend development, REST API design, database integration, authentication, and AI-powered features.
