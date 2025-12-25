# 🚀 Campus FixIt - Quick Setup Guide

Follow these steps to get your project running in VS Code!

## ✅ Prerequisites Checklist

Before starting, make sure you have these installed:

- [ ] **Node.js** (v14 or higher) - Download from https://nodejs.org/
- [ ] **MongoDB** - Download from https://www.mongodb.com/try/download/community
- [ ] **VS Code** - Download from https://code.visualstudio.com/
- [ ] **Git** - Download from https://git-scm.com/
- [ ] **Expo CLI** - Install with: `npm install -g expo-cli`

---

## 📱 Step-by-Step Setup

### Step 1: Extract the Project

1. Extract the `campus-fixit.zip` file to your desired location
2. Open VS Code
3. Go to `File` → `Open Folder` → Select the `campus-fixit` folder

### Step 2: Backend Setup

1. **Open Terminal in VS Code** (View → Terminal or Ctrl+`)

2. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

5. **Edit the `.env` file:**
   - Open `backend/.env` in VS Code
   - Update if needed (default settings should work):
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/campus-fixit
   JWT_SECRET=your_super_secret_jwt_key_change_this
   NODE_ENV=development
   ```

6. **Start MongoDB:**
   - **Windows:** Open MongoDB Compass or run `mongod` in Command Prompt
   - **Mac:** Run `brew services start mongodb-community` or `mongod`
   - **Linux:** Run `sudo systemctl start mongod`

7. **Start the backend server:**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   Server running in development mode on port 5000
   MongoDB Connected: localhost
   ```

### Step 3: Frontend Setup

1. **Open a NEW terminal** in VS Code (Click the + button in terminal panel)

2. **Navigate to frontend folder:**
   ```bash
   cd frontend
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **IMPORTANT: Update API URL**
   
   Open `frontend/services/api.js` and update line 5:
   
   **For Physical Device:**
   - Find your computer's IP address:
     - **Windows:** Open Command Prompt → Type `ipconfig` → Look for IPv4 Address
     - **Mac/Linux:** Open Terminal → Type `ifconfig` or `ip addr` → Look for inet address
   
   - Update the API_URL:
   ```javascript
   const API_URL = 'http://YOUR_IP_ADDRESS:5000/api';
   // Example: const API_URL = 'http://192.168.1.100:5000/api';
   ```

   **For Android Emulator:**
   ```javascript
   const API_URL = 'http://10.0.2.2:5000/api';
   ```

   **For iOS Simulator:**
   ```javascript
   const API_URL = 'http://localhost:5000/api';
   ```

5. **Start the Expo development server:**
   ```bash
   npm start
   ```

6. **Run the app:**
   - Press `i` for iOS Simulator (Mac only)
   - Press `a` for Android Emulator
   - Or scan the QR code with Expo Go app on your phone

---

## 🎯 Testing the App

### Create Your First Account

1. In the app, click "Register"
2. Fill in:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `password123`
   - Student ID: `STU001` (optional)
3. Click "Register"

### Report Your First Issue

1. After login, click the blue "+" button
2. Fill in:
   - Title: `Broken AC in Room 101`
   - Description: `The air conditioner is not working properly`
   - Category: Select `Electrical`
   - Location: `Building A, Room 101`
3. Optionally add a photo
4. Click "Submit Issue"

### View and Filter Issues

1. On the home screen, see your reported issue
2. Try filters:
   - Click "My Issues" to see only your issues
   - Filter by Category (Electrical, Water, etc.)
   - Filter by Status (Open, In Progress, Resolved)

---

## 🔧 Creating an Admin Account

To test admin features:

1. **Install MongoDB Compass** (GUI for MongoDB)
2. **Connect to:** `mongodb://localhost:27017`
3. **Select database:** `campus-fixit`
4. **Select collection:** `users`
5. **Find your user** and click Edit
6. **Change** `role: "student"` to `role: "admin"`
7. **Save** and logout/login in the app

Now you can update issue statuses and add remarks!

---

## 📂 Project Structure

```
campus-fixit/
├── backend/          ← Node.js/Express API
│   ├── config/       ← Database configuration
│   ├── middleware/   ← Auth & upload middleware
│   ├── models/       ← MongoDB models
│   ├── routes/       ← API routes
│   ├── uploads/      ← Uploaded images
│   └── server.js     ← Main server file
│
├── frontend/         ← React Native app
│   ├── components/   ← Reusable components
│   ├── context/      ← State management
│   ├── screens/      ← App screens
│   ├── services/     ← API calls
│   └── App.js        ← Main app file
│
├── README.md
└── API_DOCUMENTATION.md
```

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot connect to backend"

**Solution:**
- Check if backend is running (should see `Server running...` message)
- Verify API_URL in `frontend/services/api.js` matches your IP
- Make sure phone and computer are on same Wi-Fi network
- Try disabling firewall temporarily

### Issue: "MongoDB connection failed"

**Solution:**
- Check if MongoDB is running
- Windows: Open Task Manager → Services → Look for MongoDB
- Mac/Linux: Run `ps aux | grep mongod`
- If not running, start it (see Step 2.6 above)

### Issue: "Expo won't start"

**Solution:**
- Clear cache: `expo start -c`
- Delete node_modules: `rm -rf node_modules && npm install`
- Update Expo CLI: `npm install -g expo-cli@latest`

### Issue: "Image upload not working"

**Solution:**
- Check if `backend/uploads/` directory exists
- Grant camera permissions in Expo Go app
- Make sure image is under 5MB

### Issue: "Token failed / Auth error"

**Solution:**
- Clear app data in Expo Go
- Logout and login again
- Check JWT_SECRET in backend/.env

---

## 📱 Running on Different Platforms

### Physical Android Device

1. Install **Expo Go** from Google Play Store
2. Make sure phone and computer are on **same Wi-Fi**
3. Update API_URL with your computer's IP address
4. Scan QR code from Expo terminal

### Physical iOS Device

1. Install **Expo Go** from App Store
2. Make sure phone and computer are on **same Wi-Fi**
3. Update API_URL with your computer's IP address
4. Scan QR code from Camera app

### Android Emulator

1. Install Android Studio
2. Create an AVD (Android Virtual Device)
3. Start the emulator
4. In Expo terminal, press `a`
5. API_URL should be `http://10.0.2.2:5000/api`

### iOS Simulator (Mac only)

1. Install Xcode
2. In Expo terminal, press `i`
3. API_URL can be `http://localhost:5000/api`

---

## 🎓 What You've Built

This project demonstrates:

✅ **Frontend:**
- React Native with Expo
- Stack Navigation
- Context API for state management
- AsyncStorage for persistence
- Image picker integration
- Real-time filtering

✅ **Backend:**
- RESTful API with Express
- MongoDB database with Mongoose
- JWT authentication
- File upload handling
- Input validation
- Role-based access control

✅ **Features:**
- User authentication (register/login)
- Issue CRUD operations
- Photo uploads
- Real-time filtering
- Admin capabilities
- Protected routes

---

## 📊 API Testing with Postman

1. Download Postman from https://www.postman.com/
2. Import the collection:
   - Create new request
   - Base URL: `http://localhost:5000/api`
3. Test endpoints:
   - POST `/auth/register` - Create account
   - POST `/auth/login` - Get token
   - GET `/issues` - List issues (add Authorization header)
   - POST `/issues` - Create issue (form-data with photo)

---

## 🎉 You're All Set!

Your Campus FixIt app is now running! 

### Next Steps:
1. Test all features (create, view, update, delete issues)
2. Try filters and search
3. Test admin functionality
4. Add more test data
5. Take screenshots for your submission

### For Submission:
1. Create GitHub repository
2. Push your code
3. Include screenshots in README
4. Document any changes you made
5. Explain your code in comments

---

## 📞 Need Help?

- Check API_DOCUMENTATION.md for API details
- Review README.md for architecture
- Check console logs for errors
- Use MongoDB Compass to inspect database
- Use React Native Debugger for frontend issues

---

## 🌟 Tips for Success

1. **Understand the code** - Don't just copy-paste
2. **Test thoroughly** - Try all features
3. **Document changes** - Keep track of what you modify
4. **Git commits** - Commit frequently with clear messages
5. **Screenshots** - Capture your working app
6. **Code comments** - Add comments explaining logic

---

Good luck with your assignment! 🚀
