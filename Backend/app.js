const express = require("express");
const cors = require("cors");
const bookRoutes = require("./routes/bookRoutes");
const authRoutes = require("./routes/authroutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();
const allowedOrigins = (process.env.CLIENT_ORIGINS || "http://localhost:5173,http://localhost:5174")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    // Requests without an Origin header (e.g. curl/Postman/server-to-server) are allowed.
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS"));
  },
}));
app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) => res.status(200).send("Hello from Library API"));
app.use("/api/auth", authRoutes);
app.use("/api/books", authMiddleware, bookRoutes);

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.type === "entity.parse.failed") return res.status(400).json({ message: "Invalid JSON request body" });
  if (err.message === "Origin is not allowed by CORS") return res.status(403).json({ message: err.message });
  console.error("Unhandled request error:", err.message);
  return res.status(500).json({ message: "Internal server error" });
});

module.exports = app;
