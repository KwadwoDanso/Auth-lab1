// DEPENDENCIES
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// REGISTER - POST /api/users/register
router.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "A user with this email already exists" });
        }

        // Create new user - pre-save hook hashes password
        const user = await User.create({ username, email, password });

        // Respond without password
        res.status(201).json({
            _id: user._id,
            username: user.username,
            email: user.email,
        });
    } catch (error) {
        console.error("Error registering user: ", error);
        res.status(400).json({ message: error.message });
    }
});

// LOGIN - POST /api/users/login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Incorrect email or password." });
        }

        // Compare password using instance method
        const correctPw = await user.isCorrectPassword(password);
        if (!correctPw) {
            return res.status(400).json({ message: "Incorrect email or password." });
        }

        // Build JWT payload with non-sensitive data
        const payload = {
            _id: user._id,
            username: user.username,
            email: user.email,
        };

        // Sign the token
        const token = jwt.sign({ data: payload }, process.env.JWT_SECRET, { expiresIn: "2h" });

        // Respond with token and user data
        res.json({
            token,
            user: payload,
        });
    } catch (error) {
        console.error("Error logging in: ", error);
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;