# Deployment Guide

## Backend Deployment (Render)

### Prerequisites
- MongoDB Atlas account with a cluster running
- Render account (render.com)

### Steps

1. **Prepare MongoDB Connection String**
   - Go to MongoDB Atlas dashboard
   - Get your connection string (include username and password)
   - Format: `mongodb+srv://user:password@cluster0.mongodb.net/aarogyasmriti?retryWrites=true&w=majority`

2. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit - AarogyaSmriti Mini"
   git push origin main
   ```

3. **Deploy on Render**
   - Visit render.com and sign up/login
   - Click "New Web Service"
   - Connect your GitHub repository
   - Select the repository and main branch
   - Choose "Node" environment
   - Set start command: `npm start`
   - Build command: `npm install`
   - Add environment variables:
     - `MONGO_URI`: Your MongoDB connection string
     - `JWT_SECRET`: A strong random secret (use `openssl rand -base64 32`)
     - `NODE_ENV`: production
   - Click "Deploy"

4. **Get Your API URL**
   - Once deployed, Render will provide a URL like `https://aarogyasmriti-mini-api.onrender.com`
   - Use this for the frontend VITE_API_URL

## Frontend Deployment (Vercel)

### Prerequisites
- Vercel account (vercel.com)
- Backend API URL from Render deployment

### Steps

1. **Deploy on Vercel**
   - Visit vercel.com and sign up/login
   - Click "Add New Project"
   - Import your GitHub repository
   - Select "client" folder as root directory
   - Framework preset: "Vite"
   - Add environment variables:
     - `VITE_API_URL`: Your Render API URL (e.g., https://aarogyasmriti-mini-api.onrender.com)
   - Click "Deploy"

2. **Access Your App**
   - Vercel will provide a URL like `https://aarogyasmriti-mini.vercel.app`
   - Share this link with users

## Production Environment Variables

### Backend (.env in Render)
```
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://user:password@cluster0.mongodb.net/aarogyasmriti?retryWrites=true&w=majority
JWT_SECRET=your_secure_random_secret_here
```

### Frontend (.env in Vercel)
```
VITE_API_URL=https://aarogyasmriti-mini-api.onrender.com
```

## Monitoring & Maintenance

- **Render**: Check logs in Render dashboard for backend errors
- **Vercel**: Check deployment logs for build/runtime errors
- **MongoDB Atlas**: Monitor database usage and set up alerts

## Troubleshooting

- **CORS Errors**: Ensure backend `cors()` middleware allows frontend origin
- **Upload Issues**: Check `uploads/` folder exists on backend
- **Token Errors**: Verify JWT_SECRET is set and consistent
- **Connection Timeouts**: Check MongoDB Atlas IP whitelist includes Render server IPs

## Local Testing Before Deployment

```bash
# Backend
cd server
npm install
npm run seed  # Load sample data
npm run dev

# Frontend (in another terminal)
cd client
npm install
npm run dev
```

Visit http://localhost:5173 and test full authentication and CRUD flows.
