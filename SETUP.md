# TickItOff Setup Instructions

This guide will help you set up the TickItOff application on your local machine.

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **Git** - [Download here](https://git-scm.com/)
- **MongoDB Atlas account** - [Sign up here](https://www.mongodb.com/atlas)
- **Gmail account** (for email verification)

## Step 1: Clone the Repository

```bash
git clone <repository-url>
cd tio
```

## Step 2: MongoDB Atlas Setup

1. **Create a MongoDB Atlas account** at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. **Create a new cluster** (free tier is sufficient)
3. **Set up database access**:
   - Go to Security → Database Access
   - Click "Add New Database User"
   - Create a username and password (save these!)
   - Select "Read and write to any database"
4. **Set up network access**:
   - Go to Security → Network Access
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
5. **Get your connection string**:
   - Go to Clusters → Connect
   - Choose "Connect your application"
   - Copy the connection string

## Step 3: Gmail Setup (for Email Verification)

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
   - Save this password (you'll need it for the .env file)

## Step 4: Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create environment file**:
   ```bash
   # Copy the example file
   cp env.example .env
   ```

4. **Edit the .env file** with your actual values:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/tickitoff?retryWrites=true&w=majority
   JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_random
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_gmail_app_password
   CLIENT_URL=http://localhost:3000
   ```

   **Important**: Replace the placeholders with your actual values:
   - `your_username` and `your_password`: Your MongoDB Atlas credentials
   - `your_cluster`: Your MongoDB cluster name
   - `your_jwt_secret_key_here_make_it_long_and_random`: A long, random string for JWT security
   - `your_email@gmail.com`: Your Gmail address
   - `your_gmail_app_password`: The app password you generated in Step 3

5. **Start the backend server**:
   ```bash
   npm start
   # or for development with auto-restart:
   npm run dev
   ```

   You should see: `Server running on port 5000` and `MongoDB Connected: ...`

## Step 5: Frontend Setup

1. **Open a new terminal and navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

   You should see: `Local: http://localhost:3000/`

4. **Open your browser** and go to `http://localhost:3000`

## Step 6: Test the Application

1. **Visit the homepage** - You should see the TickItOff landing page
2. **Click "Get Started"** or "Login/Register" to go to the login page
3. **Click "Sign up here"** to create a new account
4. **Fill in the registration form** with your details
5. **Check your email** for the verification link
6. **Click the verification link** to activate your account
7. **Log in** with your credentials
8. **Explore the dashboard** and create some tasks

## Troubleshooting

### Backend Issues

**MongoDB Connection Error**:
- Check your MongoDB Atlas connection string
- Ensure your IP address is whitelisted
- Verify your database credentials

**Email Not Sending**:
- Check your Gmail app password
- Ensure 2FA is enabled on your Gmail account
- Verify the EMAIL_USER and EMAIL_PASS in your .env file

**Port Already in Use**:
- Change the PORT in your .env file to another number (e.g., 5001)
- Update CLIENT_URL accordingly

### Frontend Issues

**API Connection Error**:
- Ensure the backend is running on the correct port
- Check that the API_URL in `src/api/api.js` matches your backend port

**Build Errors**:
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for any missing dependencies

### General Issues

**CORS Errors**:
- The backend is configured to allow requests from `http://localhost:3000`
- If you change the frontend port, update the CORS configuration in `backend/server.js`

**JWT Token Issues**:
- Ensure your JWT_SECRET is a long, random string
- Check that the token is being stored in localStorage

## Development Tips

1. **Use nodemon for backend development**:
   ```bash
   npm run dev
   ```

2. **Check the browser console** for frontend errors

3. **Check the terminal** for backend errors

4. **Use MongoDB Compass** to view your database directly

5. **Test email functionality** with a real Gmail account

## Production Deployment

For production deployment, you'll need to:

1. Set up a production MongoDB cluster
2. Configure a production email service
3. Set up environment variables on your hosting platform
4. Build the frontend: `npm run build`
5. Deploy both backend and frontend to your hosting service

## Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Review the console logs for error messages
3. Ensure all environment variables are correctly set
4. Verify that all dependencies are installed

For additional help, create an issue in the repository or contact support.
