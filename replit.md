# Smart Waste Management System - Project Documentation

## Project Status
This is a complete MERN stack IoT project for Smart Waste Management System. The project is **ready to be exported to VS Code** for local development.

## What's Included
- ✅ Complete backend with Express.js, MongoDB models, controllers, and routes
- ✅ Complete frontend with React, Vite, Tailwind CSS
- ✅ User authentication with JWT
- ✅ Reward points system (100g = 1 point, 100 points = ₹5)
- ✅ Transaction history tracking
- ✅ Arduino integration endpoints
- ✅ Comprehensive setup instructions

## Project Structure
- `backend/` - Node.js + Express backend server
- `frontend/` - React + Vite frontend application
- `README.md` - Complete setup and usage instructions
- `SETUP_INSTRUCTIONS.md` - Quick start guide
- `ARDUINO_EXAMPLES.md` - Arduino code examples and integration guide

## For VS Code Development

### Prerequisites
1. Node.js (v16+)
2. MongoDB (local or Atlas)
3. VS Code
4. Arduino IDE (for hardware integration)

### Quick Start
See `SETUP_INSTRUCTIONS.md` for step-by-step commands.

### Key Features
1. **User Management**: Registration, login with JWT authentication
2. **Waste Tracking**: Accepts data from Arduino (wasteType, weight)
3. **Reward System**: Automatic points calculation and balance updates
4. **Dashboard**: Real-time display of points, balance, and transaction history
5. **API Endpoints**: RESTful API for all operations

## API Endpoints

### User Routes
- POST `/api/register` - Create new user
- POST `/api/login` - User login
- GET `/api/profile` - Get user profile (protected)

### Data Routes
- POST `/api/data` - Receive Arduino sensor data
- GET `/api/history/:userId` - Get user transaction history

## Environment Variables
Backend requires `.env` file with:
- PORT
- MONGODB_URI
- JWT_SECRET
- NODE_ENV

## Next Steps After Export
1. Install dependencies (backend and frontend)
2. Configure MongoDB connection
3. Start both servers
4. Register user and get user ID
5. Configure Arduino with user ID
6. Test the complete system

## Notes
- This project is designed for local development in VS Code
- MongoDB is required for the backend database
- Frontend runs on port 5173, backend on port 5000
- Arduino communicates via HTTP POST to the backend API
