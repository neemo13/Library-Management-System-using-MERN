const express = require("express");
const { register, login } = require("../controllers/authcontroller");
const loginRateLimiter = require("../middleware/loginRateLimiter");

const router = express.Router();
router.post("/register", register);
router.post("/login", loginRateLimiter, login);

module.exports = router;
