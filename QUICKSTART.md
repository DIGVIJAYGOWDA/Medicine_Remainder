# Quick Start Guide

## Project Structure

```
Medicine_Remainder/
├── server/                      # Backend API
│   ├── controllers/
│   │   ├── authController.js
│   │   └── medicineController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   └── Medicine.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── medicineRoutes.js
│   ├── config/
│   │   └── db.js
│   ├── uploads/                 # Medicine images
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   ├── .env.example
│   ├── render.yaml
│   └── .gitignore
│
├── client/                      # Frontend React app
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── MedicineCard.jsx
│   │   │   └── Loader.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AddEditMedicine.jsx
│   │   │   ├── History.jsx
│   │   │   └── Profile.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   ├── .env.example
│   ├── vercel.json
│   └── .gitignore
│
├── README.md                    # Project overview
├── DEPLOYMENT.md                # Deployment guide
└── .gitignore
```

## Setup Instructions

### Prerequisites
- Node.js 16+ installed
- MongoDB Atlas account (free tier available)
- Git

### Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Update .env with your MongoDB credentials**
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/aarogyasmriti?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_key_here_min_32_chars
   ```

5. **Load sample data (optional)**
   ```bash
   npm run seed
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **In a new terminal, navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Update .env (leave default for local development)**
   ```
   VITE_API_URL=http://localhost:5000
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`

## Features

### ✅ Authentication
- Register with email and password
- Login with JWT token
- Persistent login (localStorage)
- Profile viewing
- Protected routes

### ✅ Dashboard
- Welcome greeting
- Medicine statistics (total, taken, missed)
- Today's medicines overview
- Upcoming reminders
- Quick search and filter

### ✅ Medicine Management
- Add new medicine with image upload
- Edit existing medicines
- Delete medicines
- Mark as taken/missed
- Set reminder times
- Track dosage and frequency

### ✅ Medicine History
- View all taken/missed logs
- Filter by status
- Sort by date
- Complete audit trail

### ✅ UI/UX
- Responsive design (mobile, tablet, desktop)
- Dark mode by default
- Medical-themed design
- Rounded cards with soft shadows
- Loading states
- Error handling with user feedback

## API Endpoints

### Authentication
- `POST /api/auth/register` — Create new account
- `POST /api/auth/login` — Sign in
- `GET /api/auth/profile` — Get user profile

### Medicines
- `GET /api/medicines` — List all medicines
- `POST /api/medicines` — Add new medicine
- `PUT /api/medicines/:id` — Update medicine
- `DELETE /api/medicines/:id` — Delete medicine
- `PATCH /api/medicines/:id/taken` — Mark as taken/missed

## Browser Notifications

The app requests browser notification permission on first load. Grant permission to receive medicine reminders at scheduled times.

## Testing Credentials

After running `npm run seed`:
- **Email:** user@aarogya.com
- **Password:** Password123

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env
PORT=5001
```

### MongoDB Connection Error
- Verify MONGO_URI format
- Check IP whitelist in MongoDB Atlas (add 0.0.0.0/0 for all)
- Ensure username/password have special characters properly URL-encoded

### CORS Issues
- Backend already has CORS enabled
- Ensure frontend URL matches allowed origins

### Image Upload Not Working
- Check `uploads/` folder exists
- Verify file size < 2MB
- Check disk space available

## Production Build

### Frontend
```bash
cd client
npm run build
# Output in dist/ folder ready for Vercel
```

### Backend
```bash
cd server
# Ensure .env has production values
npm start
```

## Support & Resources

- **React Docs:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com
- **MongoDB:** https://docs.mongodb.com
- **Express:** https://expressjs.com
- **Vite:** https://vitejs.dev
