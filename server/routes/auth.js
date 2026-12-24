import express from "express";
import bcrypt from "bcrypt";
import User from "../models/user.js";

const router = express.Router();
function startSession(req, res, user, status) {
  req.session.regenerate((err) => {
    if (err) return res.status(500).json({ message: "Server error" });
    req.session.userId = user._id.toString();
    res.status(status).json({ user: { id: user._id, name: user.name, email: user.email } });
  });
}
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body ?? {};

    if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ message: "Name, email and password are required" });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash });

startSession(req, res, user, 201);  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: "Email is already registered" });
    res.status(400).json({ message: err.message });
  }
});
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    const match = user ? await bcrypt.compare(password, user.password) : false;

    if (!match) return res.status(401).json({ message: "Wrong email or password" });

startSession(req, res, user, 200);  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: "Could not log out" });
    res.clearCookie("sid");
    res.json({ message: "Logged out" });
  });
});

router.get("/me", async (req, res) => {
  try {
    const user = req.session.userId ? await User.findById(req.session.userId) : null;
    res.json({ user: user ? { id: user._id, name: user.name, email: user.email } : null });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
export default router;