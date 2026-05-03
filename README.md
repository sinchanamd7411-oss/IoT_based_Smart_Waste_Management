# IoT-based Smart Waste Management System

A complete MERN stack application for managing smart waste bins with Arduino sensor integration, real-time tracking, and reward points system.

## 📋 Project Overview

This system consists of:
- **Hardware**: Smart bin with 3 compartments (Dry, Wet, Metal)
- **Sensors**: Moisture sensor, Inductive proximity sensor, IR sensor, Load cell
- **Software**: React frontend + Node.js backend + MongoDB database
- **Reward System**: Earn points for waste disposal (100g = 1 point, 100 points = ₹5)

## 🚀 Prerequisites

Before you begin, ensure you have the following installed on your computer:

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** - Choose one option:
   - **Local MongoDB**: [Download here](https://www.mongodb.com/try/download/community)
   - **MongoDB Atlas** (Cloud): [Sign up free](https://www.mongodb.com/cloud/atlas/register)
3. **VS Code** - [Download here](https://code.visualstudio.com/)
4. **Git** (optional) - [Download here](https://git-scm.com/)

## 📁 Project Structure

```
smart-waste-management/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── controllers/
│   │   ├── userController.js     # User authentication logic
│   │   └── dataController.js     # Waste data handling
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT authentication
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Transaction.js        # Transaction schema
│   ├── routes/
│   │   ├── userRoutes.js         # User API routes
│   │   └── dataRoutes.js         # Data API routes
│   ├── .env.example              # Environment variables template
│   ├── package.json
│   └── server.js                 # Main server file
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── HistoryTable.jsx
│   │   ├── styles/
│   │   │   └── main.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md
```

## 🔧 Installation & Setup in VS Code

### Step 1: Open Project in VS Code

1. Open VS Code
2. Click **File → Open Folder**
3. Navigate to the project folder and click **Select Folder**

### Step 2: Set Up Backend

1. **Open Terminal in VS Code** (Terminal → New Terminal)

2. **Navigate to backend folder**:
   ```bash
   cd backend
   ```

3. **Install backend dependencies**:
   ```bash
   npm install
   ```

4. **Create environment file**:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   
5. **Configure `.env` file**:
   
   **Option A - Local MongoDB**:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/smart-waste-management
   JWT_SECRET=your_super_secret_jwt_key_change_this
   NODE_ENV=development
   ```

   **Option B - MongoDB Atlas (Cloud)**:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-waste-management?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_change_this
   NODE_ENV=development
   ```

   Replace `username`, `password`, and `cluster` with your MongoDB Atlas credentials.

### Step 3: Set Up Frontend

1. **Open a new terminal** (Click the + icon in terminal)

2. **Navigate to frontend folder**:
   ```bash
   cd frontend
   ```

3. **Install frontend dependencies**:
   ```bash
   npm install
   ```

### Step 4: Start MongoDB (If using local MongoDB)

**Windows**:
```bash
net start MongoDB
```

**macOS/Linux**:
```bash
sudo systemctl start mongod
```

Or start MongoDB Compass and connect to `mongodb://localhost:27017`

### Step 5: Run the Application

You'll need **TWO terminals** open:

**Terminal 1 - Backend Server**:
```bash
cd backend
npm start
```
You should see: `Server running on port 5000` and `MongoDB Connected`

**Terminal 2 - Frontend Development Server**:
```bash
cd frontend
npm run dev
```
You should see: `Local: http://localhost:5173/`

### Step 6: Access the Application

Open your browser and go to:
```
http://localhost:5173
```

## 🎮 Using the Application

### 1. Register a New User
- Click **Register** in the navigation
- Fill in your name, email, and password
- Click **Register** button

### 2. Login
- Use your email and password to login
- You'll be redirected to the dashboard

### 3. View Dashboard
- See your total points and balance
- View recent transactions
- Track your waste contributions

## 🔌 Arduino Integration

### Arduino HTTP Request Setup

Your Arduino should send data to the backend API using HTTP POST requests.

**Endpoint**: `http://localhost:5000/api/data`

**Required Headers**:
- `Content-Type: application/json`
- `X-API-Key: YOUR_USER_ID` (for authentication)

**Required Data**:
```json
{
  "wasteType": "dry",
  "weight": 250
}
```

### Arduino Code Example (ESP8266/ESP32)

```cpp
#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>
#include <ArduinoJson.h>

const char* ssid = "Your_WiFi_SSID";
const char* password = "Your_WiFi_Password";
const char* serverUrl = "http://YOUR_COMPUTER_IP:5000/api/data";

// API Key (Your User ID) - acts as authentication
String apiKey = "USER_ID_HERE";

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(1000);
    Serial.println("Connecting to WiFi...");
  }
  Serial.println("Connected to WiFi");
}

void sendWasteData(String wasteType, int weight) {
  if(WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    WiFiClient client;
    
    http.begin(client, serverUrl);
    http.addHeader("Content-Type", "application/json");
    http.addHeader("X-API-Key", apiKey);
    
    StaticJsonDocument<200> doc;
    doc["wasteType"] = wasteType;
    doc["weight"] = weight;
    
    String jsonData;
    serializeJson(doc, jsonData);
    
    int httpResponseCode = http.POST(jsonData);
    
    if (httpResponseCode > 0) {
      String response = http.getString();
      Serial.println("Response: " + response);
    } else {
      Serial.println("Error sending data");
    }
    
    http.end();
  }
}

void loop() {
  // Read sensors and determine waste type
  String detectedWaste = detectWasteType();
  int measuredWeight = readLoadCell();
  
  // Send data to backend
  sendWasteData(detectedWaste, measuredWeight);
  
  delay(5000); // Wait 5 seconds before next reading
}

String detectWasteType() {
  // Your sensor logic here
  // Return "dry", "wet", or "metal"
  return "dry";
}

int readLoadCell() {
  // Your load cell reading logic here
  return 250; // Return weight in grams
}
```

### Getting User ID

After registering a user, you can get the user ID by:
1. Login to the application
2. Open browser console (F12)
3. Type: `JSON.parse(localStorage.getItem('userInfo'))._id`
4. Copy the ID and paste it in your Arduino code

## 📡 API Endpoints

### User Routes

**POST** `/api/register`
- Register a new user
- Body: `{ "name": "string", "email": "string", "password": "string" }`

**POST** `/api/login`
- Login user
- Body: `{ "email": "string", "password": "string" }`

**GET** `/api/profile`
- Get user profile (requires authentication)
- Header: `Authorization: Bearer <token>`

### Data Routes

**POST** `/api/data`
- Receive waste data from Arduino
- Headers: `X-API-Key: <user_id>` (required for authentication)
- Body: `{ "wasteType": "dry|wet|metal", "weight": number }`

**GET** `/api/history/:userId`
- Get last 5 transactions for a user
- Headers: `Authorization: Bearer <token>` (required for authentication)

## 🎯 Reward System Logic

- **Points Calculation**: 100g of waste = 1 point (proportional, e.g., 250g = 2.5 points)
- **Balance Calculation**: 100 points = ₹5
- **Automatic Update**: Dashboard refreshes every 5 seconds

## 🛠️ Troubleshooting

### MongoDB Connection Error
**Problem**: `Error: connect ECONNREFUSED`
**Solution**: 
- Ensure MongoDB is running
- Check MONGODB_URI in `.env` file
- For local MongoDB, use: `mongodb://localhost:27017/smart-waste-management`

### CORS Error
**Problem**: Frontend can't connect to backend
**Solution**: 
- Ensure backend is running on port 5000
- Check that CORS is enabled in `server.js`

### Port Already in Use
**Problem**: `Error: listen EADDRINUSE: address already in use`
**Solution**:
- Kill the process using the port
- Windows: `netstat -ano | findstr :5000` then `taskkill /PID <PID> /F`
- macOS/Linux: `lsof -ti:5000 | xargs kill -9`

### Arduino Can't Connect
**Problem**: Arduino POST request fails
**Solution**:
- Replace `localhost` with your computer's IP address
- Find IP: Windows: `ipconfig`, macOS/Linux: `ifconfig`
- Use: `http://192.168.x.x:5000/api/data`
- Ensure Arduino and computer are on same network

## 🔐 Security Notes

- Change `JWT_SECRET` in production
- Never commit `.env` file to version control
- Use HTTPS in production
- Implement rate limiting for API endpoints

## 📦 Dependencies

### Backend
- express - Web framework
- mongoose - MongoDB ODM
- cors - Enable CORS
- dotenv - Environment variables
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication

### Frontend
- react - UI library
- react-router-dom - Routing
- axios - HTTP client
- tailwindcss - CSS framework
- vite - Build tool

## 🎓 For Development

**Run backend with auto-restart**:
```bash
cd backend
npm install -g nodemon
npm run dev
```

**Build frontend for production**:
```bash
cd frontend
npm run build
```

## 📄 License

This project is created for educational purposes as a mini project which based on IoT.

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Ensure all dependencies are installed correctly
3. Verify MongoDB connection
4. Check that both servers are running

---

**Happy Waste Management! ♻️**
