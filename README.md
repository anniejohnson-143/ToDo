# TickItOff - Task Management Application

A modern, full-stack task management application built with React, Node.js, and MongoDB.

## Features

- **User Authentication**: Secure registration and login with email verification
- **Task Management**: Create, edit, delete, and organize tasks
- **Priority Levels**: Set high, medium, or low priority for tasks
- **Due Dates**: Add deadlines to your tasks
- **Tags**: Categorize tasks with custom tags
- **Status Tracking**: Mark tasks as pending or completed
- **Dashboard**: View task statistics and recent activities
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **nodemailer** for email verification
- **CORS** for cross-origin requests

### Frontend
- **React 18** with functional components and hooks
- **React Router** for navigation
- **Axios** for API communication
- **Vite** for build tooling
- **CSS3** with modern styling and animations

## Project Structure

```
tio/
├── backend/                 # Backend API
│   ├── config/
│   │   └── db.js           # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── utils/
│   │   └── emailService.js
│   ├── server.js
│   └── package.json
│
└── frontend/               # Frontend React App
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── api.js
    │   ├── components/
    │   │   ├── Auth/
    │   │   │   ├── Login.jsx
    │   │   │   ├── Register.jsx
    │   │   │   └── Auth.css
    │   │   ├── Tasks/
    │   │   │   ├── TaskForm.jsx
    │   │   │   ├── TaskList.jsx
    │   │   │   ├── TaskItem.jsx
    │   │   │   └── Tasks.css
    │   │   ├── Navbar.jsx
    │   │   ├── Loader.jsx
    │   │   └── Navbar.css
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── About.jsx
    │   │   ├── Contact.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── TaskManagement.jsx
    │   │   ├── VerifyEmail.jsx
    │   │   ├── NotFound.jsx
    │   │   └── *.css files
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── package.json
    └── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- Email service (Gmail recommended)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/tickitoff?retryWrites=true&w=majority
   JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_random
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_app_password
   CLIENT_URL=http://localhost:3000
   ```

4. Start the backend server:
   ```bash
   npm start
   # or for development with nodemon
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:3000`

## Environment Variables

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port number | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Secret key for JWT tokens | `your_secret_key` |
| `EMAIL_USER` | Gmail address for sending emails | `your_email@gmail.com` |
| `EMAIL_PASS` | Gmail app password | `your_app_password` |
| `CLIENT_URL` | Frontend URL for email links | `http://localhost:3000` |

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify-email` - Verify email with token
- `GET /api/auth/profile` - Get user profile (protected)

### Tasks
- `GET /api/tasks` - Get all tasks (protected)
- `GET /api/tasks/:id` - Get single task (protected)
- `POST /api/tasks` - Create new task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)
- `PATCH /api/tasks/:id/toggle` - Toggle task status (protected)
- `GET /api/tasks/stats` - Get task statistics (protected)

## User Flow

1. **Visitor** lands on homepage with TickItOff branding
2. **Registration** - User creates account with email verification
3. **Login** - Verified users can log in
4. **Dashboard** - View task statistics and recent tasks
5. **Task Management** - Create, edit, delete, and organize tasks
6. **Logout** - Secure session termination

## Features in Detail

### Authentication System
- Secure password hashing with bcryptjs
- JWT token-based authentication
- Email verification for new accounts
- Protected routes for authenticated users

### Task Management
- Full CRUD operations for tasks
- Priority levels (high, medium, low)
- Due date tracking with overdue detection
- Custom tags for categorization
- Status tracking (pending/completed)
- Filtering by status and priority

### Dashboard
- Task statistics overview
- Completion rate calculation
- Recent tasks display
- Quick action buttons

### Responsive Design
- Mobile-first approach
- Modern UI with gradients and animations
- Smooth transitions and hover effects
- Cross-browser compatibility

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@tickitoff.com or create an issue in the repository.
