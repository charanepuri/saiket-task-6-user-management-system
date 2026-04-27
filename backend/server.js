const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect MongoDB
mongoose.connect("mongodb+srv://charanepuriteja_db_user:gCUwrtdnflaODUMe@cluster0.ubwsysw.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Atlas Connected ✅"))
  .catch(err => console.log(err));

// ✅ Schema
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});

const User = mongoose.model("User", UserSchema);

// GET
app.get("/api/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// POST
app.post("/api/users", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

// PUT
app.put("/api/users/:id", async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Updated" });
});

// DELETE
app.delete("/api/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ROOT
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

app.listen(5000, () =>
  console.log("Server running at http://localhost:5000")
);