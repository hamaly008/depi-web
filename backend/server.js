import express from "express";
import cors from "cors";
import { users } from "./users.js";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Login route
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  res.json({ success: true, message: "Login successful", username: user.username });
});

// ✅ Example route: Get daily calories
app.get("/api/calories/:username", (req, res) => {
  const { username } = req.params;
  res.json({ username, dailyCalories: 2000 });
});

app.listen(5000, () => console.log("✅ Backend running on http://localhost:5000"));
