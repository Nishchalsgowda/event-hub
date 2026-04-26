const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* =======================
   DATABASE (TEMP MEMORY)
======================= */

let events = [];
let achievements = [];

let users = [
  { id: 1, username: "student", password: "1234", role: "student" },
  { id: 2, username: "college", password: "1234", role: "institution" }
];

/* =======================
   HOME
======================= */

app.get("/", (req, res) => {
  res.send("Backend running without MongoDB 🚀");
});

/* =======================
   REGISTER
======================= */

app.post("/register", (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password) {
    return res.json({
      success: false,
      message: "Username and password required"
    });
  }

  const exists = users.find(u => u.username === username);

  if (exists) {
    return res.json({
      success: false,
      message: "User already exists"
    });
  }

  const newUser = {
    id: Date.now(),
    username,
    password,
    role
  };

  users.push(newUser);

  res.json({
    success: true,
    message: "User registered successfully"
  });
});

/* =======================
   LOGIN
======================= */

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.json({
      success: false,
      message: "Invalid credentials"
    });
  }

  res.json({
    success: true,
    message: "Login successful",
    role: user.role,
    username: user.username
  });
});

/* =======================
   🧨 DELETE ACCOUNT (NEW)
======================= */

app.post("/delete-account", (req, res) => {
  const { username, password } = req.body;

  const userIndex = users.findIndex(
    u => u.username === username && u.password === password
  );

  if (userIndex === -1) {
    return res.json({
      success: false,
      message: "Invalid username or password"
    });
  }

  users.splice(userIndex, 1);

  res.json({
    success: true,
    message: "Account deleted successfully"
  });
});

/* =======================
   EVENTS
======================= */

app.post("/add-event", (req, res) => {
  const { title, description, date, category } = req.body;

  const newEvent = {
    id: Date.now(),
    title,
    description,
    date,
    category
  };

  events.push(newEvent);

  res.json({
    success: true,
    event: newEvent
  });
});

app.get("/events", (req, res) => {
  res.json(events);
});

app.delete("/delete-event/:id", (req, res) => {
  events = events.filter(event => event.id != req.params.id);

  res.json({
    success: true,
    message: "Event deleted"
  });
});

/* =======================
   ACHIEVEMENTS
======================= */

app.post("/add-achievement", (req, res) => {
  const { username, title, description } = req.body;

  const newAch = {
    id: Date.now(),
    username,
    title,
    description
  };

  achievements.push(newAch);

  res.json({
    success: true,
    message: "Achievement added successfully",
    achievement: newAch
  });
});

app.get("/achievements", (req, res) => {
  res.json(achievements);
});

app.delete("/delete-achievement/:id", (req, res) => {
  achievements = achievements.filter(a => a.id != req.params.id);

  res.json({
    success: true,
    message: "Achievement deleted"
  });
});

/* =======================
   START SERVER
======================= */

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});