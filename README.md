# AarogyaSmriti Mini

AarogyaSmriti Mini is a production-ready full-stack medicine reminder and management platform built with React, Tailwind CSS, Node.js, Express, MongoDB, JWT authentication, and image upload support.

## Features

- Authentication with JWT
- Dashboard with today’s medicines and upcoming reminders
- Medicine CRUD with image uploads
- Reminder alerts and overdue tracking
- Search and filtering by medicine status
- Medicine history with taken and missed logs
- Responsive design with dark mode support

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router DOM, Axios
- Backend: Node.js, Express, MongoDB Atlas, Mongoose, JWT, Multer

## Repository Structure

- `server/` — backend API, authentication, MongoDB models, file upload
- `client/` — React frontend, routing, auth context, pages, dashboard UI

## Setup Instructions

### Backend

1. `cd server`
2. Copy `.env.example` to `.env`
3. Fill values for `MONGO_URI`, `JWT_SECRET`, and `PORT`
4. `npm install`
5. `npm run dev`

### Frontend

1. `cd client`
2. Copy `.env.example` to `.env`
3. Update `VITE_API_URL` to your backend URL
4. `npm install`
5. `npm run dev`

## Deployment

- Frontend is ready for Vercel deployment.
- Backend is ready for Render deployment.

## Environment Examples

See `server/.env.example` and `client/.env.example`.
