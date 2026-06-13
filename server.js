// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const LOCAL_MONGO_URI = "mongodb://127.0.0.1:27017/movieApp";

mongoose.connect(LOCAL_MONGO_URI)
  .then(() => console.log("✅ Connected Successfully to MongoDB!"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// 🧼 CLEAN SCHEMA: Maintained exactly as requested
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});
const User = mongoose.model('User', userSchema);

// Signup Route
app.post('/api/signup', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Quick validation helper
    if (!email || !password) {
      return res.status(400).json({ message: "Missing required identification fields." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists!" });

    const newUser = new User({ email, password });
    await newUser.save();
    
    res.status(201).json({ success: true, message: "User registered successfully!" });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Registration structural failure." });
  }
});

// Login Route
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email, password });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    // Returns success cleanly to let the frontend know it is safe to save to AsyncStorage
    res.status(200).json({ 
      success: true, 
      message: "Login successful!", 
      user: { email: user.email } 
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Local server could not process the request." });
  }
});

const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server listening natively on port ${PORT}`);
});