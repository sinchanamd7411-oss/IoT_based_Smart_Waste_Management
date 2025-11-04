# Quick Setup Instructions for VS Code

## Step-by-Step Commands

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Configure Backend Environment
```bash
cp .env.example .env
```

Then edit `backend/.env` and set your MongoDB connection:
- For local MongoDB: `mongodb://localhost:27017/smart-waste-management`
- For MongoDB Atlas: Get your connection string from MongoDB Atlas

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 4. Start MongoDB
**Windows:**
```bash
net start MongoDB
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
```

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 6. Open in Browser
```
http://localhost:5173
```

## After Importing to VS Code

1. Open the project folder in VS Code
2. Open integrated terminal (Ctrl + `)
3. Follow steps 1-6 above
4. Register a new user
5. Get your user ID from browser console: `JSON.parse(localStorage.getItem('userInfo'))._id`
6. Use this ID in your Arduino code

## Arduino Configuration

Replace these values in Arduino code:
- WiFi SSID and Password
- Your computer's IP address (instead of localhost)
- User ID from step 5

## Testing the System

1. Register and login to the web app
2. Send a test request from Arduino or use Postman:
   ```
   POST http://localhost:5000/api/data
   {
     "userId": "YOUR_USER_ID",
     "wasteType": "dry",
     "weight": 250
   }
   ```
3. Check dashboard for updated points and balance
