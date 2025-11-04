# Complete Guide: Running Smart Waste Management System in VS Code

## 📥 Step 1: Export from Replit

1. Download this project as a ZIP file from Replit
2. Extract to your desired location (e.g., `C:\Projects\smart-waste-management`)

## 🔧 Step 2: Install Prerequisites

### A. Install Node.js
1. Download from [https://nodejs.org/](https://nodejs.org/)
2. Choose LTS version (v18 or v20)
3. Run installer and follow the wizard
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### B. Install MongoDB

**Option 1: MongoDB Atlas (Cloud - Recommended)**
1. Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for free account
3. Create a cluster (choose free tier)
4. Create database user with password
5. Whitelist IP address (or allow from anywhere: 0.0.0.0/0)
6. Get connection string:
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Save for later (looks like: `mongodb+srv://username:password@cluster.mongodb.net/...`)

**Option 2: Local MongoDB**
1. Download from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Install MongoDB Community Edition
3. Start MongoDB service:
   - **Windows**: Starts automatically OR `net start MongoDB`
   - **macOS**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`

### C. Install VS Code
1. Download from [https://code.visualstudio.com/](https://code.visualstudio.com/)
2. Install recommended extensions:
   - ES7+ React/Redux snippets
   - Prettier - Code formatter
   - ESLint

## 📂 Step 3: Open Project in VS Code

1. Open VS Code
2. File → Open Folder
3. Navigate to extracted project folder
4. Click "Select Folder"

## ⚙️ Step 4: Configure Backend

### A. Setup Environment Variables

1. In VS Code, navigate to `backend` folder
2. Find `.env.example` file
3. Create new file named `.env` in the same folder
4. Copy this content and update with your values:

**For MongoDB Atlas:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-waste-management?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_12345
NODE_ENV=development
```

**For Local MongoDB:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-waste-management
JWT_SECRET=your_super_secret_jwt_key_12345
NODE_ENV=development
```

**Important:** 
- Replace `username`, `password`, `cluster` with your MongoDB Atlas credentials
- Change `JWT_SECRET` to a random secure string

### B. Install Backend Dependencies

1. Open terminal in VS Code: Terminal → New Terminal (or Ctrl + `)
2. Navigate to backend folder:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Wait for installation to complete (1-2 minutes)

## 🎨 Step 5: Configure Frontend

### A. Install Frontend Dependencies

1. Open a NEW terminal (click + icon in terminal panel)
2. Navigate to frontend folder:
   ```bash
   cd frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Wait for installation to complete (1-2 minutes)

## 🚀 Step 6: Run the Application

You need **TWO terminals** running simultaneously.

### Terminal 1: Start Backend Server

```bash
cd backend
npm start
```

**Success looks like:**
```
Server running on port 5000
MongoDB Connected: cluster.mongodb.net
```

**If you see errors:**
- MongoDB connection error → Check your MONGODB_URI in `.env`
- Port in use → Change PORT in `.env` or kill the process

### Terminal 2: Start Frontend Server

```bash
cd frontend
npm run dev
```

**Success looks like:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

## 🌐 Step 7: Access the Application

1. Open your browser
2. Go to: `http://localhost:5173`
3. You should see the Smart Waste Management home page

## 👤 Step 8: Create Your First User

1. Click "Register" in the navigation
2. Fill in:
   - Name: Your name
   - Email: your.email@example.com
   - Password: At least 6 characters
3. Click "Register"
4. You'll be automatically logged in and redirected to dashboard

## 🔑 Step 9: Get Your User ID (for Arduino)

1. While logged in, press F12 to open Developer Tools
2. Go to "Console" tab
3. Type this command and press Enter:
   ```javascript
   JSON.parse(localStorage.getItem('userInfo'))._id
   ```
4. Copy the ID that appears (looks like: `64a1b2c3d4e5f6789abcdef0`)
5. **Save this ID** - you'll need it for Arduino

## 🤖 Step 10: Configure Arduino

### A. Find Your Computer's IP Address

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., `192.168.1.100`)

**macOS/Linux:**
```bash
ifconfig
```
Look for "inet" address (e.g., `192.168.1.100`)

### B. Update Arduino Code

1. Open `ARDUINO_EXAMPLES.md` file
2. Copy the complete Arduino code
3. Open Arduino IDE
4. Paste the code
5. Update these values:
   ```cpp
   const char* ssid = "Your_WiFi_Name";
   const char* password = "Your_WiFi_Password";
   const char* serverUrl = "http://192.168.1.100:5000/api/data";  // Use YOUR computer's IP
   String apiKey = "64a1b2c3d4e5f6789abcdef0";  // Use YOUR user ID from Step 9
   ```

### C. Install Required Arduino Libraries

In Arduino IDE:
1. Sketch → Include Library → Manage Libraries
2. Search and install:
   - **ESP8266WiFi** (for ESP8266)
   - **ESP8266HTTPClient** (for ESP8266)
   - **ArduinoJson** by Benoit Blanchon
   - **HX711** by Bogdan Necula (if using load cell)

### D. Upload to Arduino

1. Connect your Arduino/ESP8266 to computer
2. Select correct board and port
3. Click Upload
4. Open Serial Monitor (115200 baud)
5. You should see "Connected to WiFi"

## ✅ Step 11: Test the Complete System

### Test 1: Web Application
1. Access `http://localhost:5173`
2. Register/Login
3. View dashboard - should show 0 points initially

### Test 2: Arduino Integration (if hardware ready)
1. Dispose waste in smart bin
2. Arduino sends data automatically
3. Refresh dashboard - points should update

### Test 3: Manual API Test (without Arduino)

Using PowerShell (Windows) or Terminal (Mac/Linux):

```bash
curl -X POST http://localhost:5000/api/data \
  -H "Content-Type: application/json" \
  -H "X-API-Key: YOUR_USER_ID" \
  -d '{
    "wasteType": "dry",
    "weight": 250
  }'
```

Replace `YOUR_USER_ID` with the ID from Step 9.

**Or use Postman:**
1. Create new POST request
2. URL: `http://localhost:5000/api/data`
3. Headers:
   - `Content-Type: application/json`
   - `X-API-Key: YOUR_USER_ID`
4. Body (raw JSON):
   ```json
   {
     "wasteType": "dry",
     "weight": 250
   }
   ```
5. Click Send
6. Refresh dashboard to see +2.5 points

## 🐛 Troubleshooting

### Backend won't start

**Error: MongoDB connection failed**
- Solution: Check MONGODB_URI in `.env`
- For Atlas: Ensure IP is whitelisted
- For local: Ensure MongoDB service is running

**Error: Port 5000 already in use**
- Solution: Change PORT in `.env` to 5001
- Or kill existing process

### Frontend won't start

**Error: Port 5173 already in use**
- Solution: Kill the process or change port in `vite.config.js`

### Can't connect from Arduino

**Error: Connection refused**
- Ensure backend is running
- Use computer's IP address, not `localhost`
- Ensure Arduino and computer on same WiFi network
- Check firewall settings (allow port 5000)

### Points not updating

- Check console for errors (F12)
- Verify user ID in Arduino matches your account
- Check X-API-Key header is included
- Look at backend terminal for error messages

### Dashboard shows "Loading..."

- Check backend is running
- Verify MongoDB connection
- Open browser console (F12) for errors
- Check network tab for failed requests

## 📊 Understanding the System

### Reward System
- 100g = 1 point (proportional: 250g = 2.5 points)
- 100 points = ₹5 redeemable
- Automatic calculation on each disposal

### Waste Types
- **Dry**: Paper, cardboard, plastic bottles
- **Wet**: Food waste, organic matter
- **Metal**: Cans, metal objects

### Security
- User passwords are hashed with bcrypt
- JWT tokens for web authentication
- API key (User ID) for Arduino authentication
- History access restricted to own account

## 🎓 Development Tips

### Run backend with auto-restart
```bash
cd backend
npm install -g nodemon
npm run dev
```

### View database in MongoDB Compass
1. Download MongoDB Compass
2. Connect using your MONGODB_URI
3. Browse collections: `users`, `transactions`

### Clear database (fresh start)
In MongoDB Compass, drop the database or collections

## 🎯 Next Steps

1. ✅ Complete hardware setup with sensors
2. ✅ Calibrate load cell for accurate weight
3. ✅ Test waste type detection logic
4. ✅ Add more users for testing
5. ✅ Monitor and collect real waste data

## 📞 Getting Help

If stuck:
1. Check the main `README.md` for detailed information
2. Review `ARDUINO_EXAMPLES.md` for Arduino code
3. Look at terminal/console errors
4. Verify all prerequisites are installed
5. Ensure both servers are running

---

**Congratulations! Your Smart Waste Management System is ready! 🎉**
