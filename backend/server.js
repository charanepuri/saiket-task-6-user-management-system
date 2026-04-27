// Import packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // ✅ Load env variables

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Connect MongoDB (from .env)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas Connected ✅"))
  .catch((err) => console.error("MongoDB Error:", err));

// ✅ Schema
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  }
});

// Model
const User = mongoose.model("User", UserSchema);


// ================= ROUTES ================= //

// ✅ GET all users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});


// ✅ POST create user
app.post("/api/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
});


// ✅ PUT update user
app.put("/api/users/:id", async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json({ message: "User updated ✅" });
  } catch (error) {
    res.status(500).json({ error: "Failed to update user" });
  }
});


// ✅ DELETE user
app.delete("/api/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted ❌" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete user" });
  }
});


// ✅ ROOT ROUTE
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});


// ✅ Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});