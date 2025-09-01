# TickItOff Deployment Guide

## Setting up for Live Server Deployment

### 1. Backend Configuration (.env file)

Create a `.env` file in the `backend` folder with the following content:

```env
PORT=5000
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/tickitoff?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
CLIENT_URL=https://your-domain.com
```

**Replace the following:**
- `your_username:your_password@your_cluster.mongodb.net` - Your MongoDB Atlas connection string
- `your_jwt_secret_key_here` - A random secret key for JWT tokens
- `your_email@gmail.com` - Your Gmail address
- `your_email_app_password` - Your Gmail app password
- `https://your-domain.com` - Your live server domain (use HTTPS for production)

### 2. Frontend Configuration (.env file)

Create a `.env` file in the `frontend` folder with the following content:

```env
# For production
VITE_API_URL=https://your-domain.com:5000/api

# For development
# VITE_API_URL=http://localhost:5000/api
```

### 3. Server Setup Options

#### Option A: Using a Domain Name
If you have a domain name (e.g., `yourdomain.com`):
- Set `CLIENT_URL=https://yourdomain.com` in backend `.env`
- Set `VITE_API_URL=https://yourdomain.com:5000/api` in frontend `.env`

#### Option B: Using Server IP Address
If you have a server IP (e.g., `123.456.789.012`):
- Set `CLIENT_URL=http://123.456.789.012:3001` in backend `.env`
- Set `VITE_API_URL=http://123.456.789.012:5000/api` in frontend `.env`

#### Option C: Using ngrok (for testing)
For temporary public access during development:

1. Install ngrok: `npm install -g ngrok`
2. Start your backend: `cd backend && node server.js`
3. Start your frontend: `cd frontend && npm run dev`
4. In a new terminal, run: `ngrok http 3001` (for frontend)
5. In another terminal, run: `ngrok http 5000` (for backend)
6. Use the ngrok URLs in your `.env` files

### 4. CORS Configuration

Make sure your backend allows requests from your frontend domain. The current setup should work, but if you encounter CORS issues, update `backend/server.js`:

```javascript
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3001',
  credentials: true
}));
```

### 5. SSL/HTTPS Setup

For production, use HTTPS:
- Set up SSL certificates for your domain
- Use `https://` in your URLs
- Configure your server to redirect HTTP to HTTPS

### 6. Port Configuration

Make sure your server allows traffic on the required ports:
- Port 3001: Frontend (React app)
- Port 5000: Backend (Node.js API)

### 7. Testing the Setup

1. Start your backend: `cd backend && node server.js`
2. Start your frontend: `cd frontend && npm run dev`
3. Register a new user
4. Check your email for the verification link
5. The verification link should now work with your live server domain

### Example Configuration

**Backend .env:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://john:password123@cluster0.mongodb.net/tickitoff
JWT_SECRET=my-super-secret-jwt-key-2024
EMAIL_USER=myapp@gmail.com
EMAIL_PASS=my-gmail-app-password
CLIENT_URL=https://tickitoff.com
```

**Frontend .env:**
```env
VITE_API_URL=https://tickitoff.com:5000/api
```

### Troubleshooting

1. **Verification links not working**: Check that `CLIENT_URL` in backend `.env` matches your actual domain
2. **API calls failing**: Check that `VITE_API_URL` in frontend `.env` points to your backend
3. **CORS errors**: Ensure your backend CORS configuration allows your frontend domain
4. **Email not sending**: Verify your Gmail credentials and app password in backend `.env`
