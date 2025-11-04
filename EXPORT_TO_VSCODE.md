# How to Export This Project to VS Code

## Step 1: Download the Project

### Option A: Download as ZIP
1. Click the **three dots** menu in Replit
2. Select **Download as ZIP**
3. Extract the ZIP file to your desired location

### Option B: Clone via Git (if connected to GitHub)
```bash
git clone <your-repo-url>
```

## Step 2: Open in VS Code

1. Open VS Code
2. Click **File → Open Folder**
3. Navigate to the extracted/cloned folder
4. Click **Select Folder**

## Step 3: Install MongoDB

Choose one of these options:

### Option A: MongoDB Atlas (Cloud - Recommended for beginners)
1. Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
2. Create a free account
3. Create a new cluster (free tier)
4. Click **Connect** → **Connect your application**
5. Copy the connection string
6. Replace `<password>` with your database password
7. Paste in `backend/.env` as MONGODB_URI

### Option B: Local MongoDB
1. Download from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Install MongoDB
3. Start MongoDB service
4. Use `mongodb://localhost:27017/smart-waste-management` in `.env`

## Step 4: Configure Environment

1. In VS Code, navigate to `backend` folder
2. Create `.env` file from template:
   ```bash
   cp .env.example .env
   ```
3. Edit `.env` with your MongoDB connection string

## Step 5: Install Dependencies

Open terminal in VS Code (Ctrl + ` or View → Terminal):

### Backend:
```bash
cd backend
npm install
```

### Frontend:
```bash
cd ../frontend
npm install
```

## Step 6: Run the Application

You need TWO terminal windows:

### Terminal 1 - Backend:
```bash
cd backend
npm start
```
✅ Should see: "Server running on port 5000" and "MongoDB Connected"

### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```
✅ Should see: "Local: http://localhost:5173/"

## Step 7: Access the Application

Open browser: `http://localhost:5173`

## Step 8: Arduino Integration

1. Register a user in the web app
2. Login and open browser console (F12)
3. Run: `JSON.parse(localStorage.getItem('userInfo'))._id`
4. Copy the user ID
5. Open Arduino code in `ARDUINO_EXAMPLES.md`
6. Replace `YOUR_USER_ID` with the copied ID
7. Replace `localhost` with your computer's IP address
8. Upload code to Arduino

## Troubleshooting

### Can't connect to MongoDB
- Ensure MongoDB is running
- Check connection string in `.env`
- For Atlas, whitelist your IP address

### Port already in use
- Kill process: `npx kill-port 5000` or `npx kill-port 5173`
- Or change PORT in `.env` and `vite.config.js`

### Frontend can't reach backend
- Ensure backend is running on port 5000
- Check CORS is enabled
- Try accessing `http://localhost:5000` directly

## File Structure Check

After export, you should have:
```
smart-waste-management/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── .env (you create this)
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── README.md
├── SETUP_INSTRUCTIONS.md
└── ARDUINO_EXAMPLES.md
```

## Success Checklist

- ✅ MongoDB installed and running
- ✅ Backend dependencies installed
- ✅ Frontend dependencies installed
- ✅ `.env` file configured
- ✅ Backend server running without errors
- ✅ Frontend server running without errors
- ✅ Can access http://localhost:5173
- ✅ Can register and login users
- ✅ Dashboard displays correctly

## Need Help?

1. Check the `README.md` for detailed documentation
2. Review `SETUP_INSTRUCTIONS.md` for quick commands
3. See `ARDUINO_EXAMPLES.md` for hardware integration
4. Ensure all prerequisites are installed
5. Verify MongoDB connection string
