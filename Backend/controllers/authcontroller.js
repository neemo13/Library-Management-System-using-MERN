const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

exports.register = async (req, res) => {
  const { name, email, password } = req.body || {};
  if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Name, email and password must be strings" });
  }

  const cleanName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();
  if (!cleanName || !normalizedEmail || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }
  if (cleanName.length > 80) return res.status(400).json({ message: "Name must be 80 characters or fewer" });
  if (normalizedEmail.length > 254 || !EMAIL_REGEX.test(normalizedEmail)) {
    return res.status(400).json({ message: "Invalid email format" });
  }
  if (password.length < 6 || password.length > 128) {
    return res.status(400).json({ message: "Password must be between 6 and 128 characters" });
  }

  try {
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) return res.status(409).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ name: cleanName, email: normalizedEmail, password: hashedPassword });
    return res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    // The unique index is the final protection against simultaneous duplicate registrations.
    if (error.code === 11000) return res.status(409).json({ message: "User already exists" });
    if (error.name === "ValidationError") return res.status(400).json({ message: error.message });
    console.error("Registration error:", error.message);
    return res.status(500).json({ message: "Unable to register user" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail.length > 254 || password.length > 128) {
    return res.status(400).json({ message: "Invalid email or password" });
  }

  try {
    const user = await User.findOne({ email: normalizedEmail });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is not configured");
      return res.status(500).json({ message: "Authentication is temporarily unavailable" });
    }
    const token = jwt.sign(
      { id: user._id.toString(), email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    return res.status(200).json({ token });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ message: "Unable to log in" });
  }
};
