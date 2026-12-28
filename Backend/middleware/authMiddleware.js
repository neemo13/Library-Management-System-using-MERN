const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (typeof authHeader !== "string" || !/^Bearer\s+\S+$/i.test(authHeader)) {
    return res.status(401).json({ message: "A valid bearer token is required" });
  }
  if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is not configured");
    return res.status(500).json({ message: "Authentication is temporarily unavailable" });
  }
  const token = authHeader.trim().split(/\s+/)[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = authMiddleware;
