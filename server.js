// DEPENDENCIES
const express = require("express");
const app = express();
require("dotenv").config();

// Local Environmental Variables
const PORT = process.env.PORT || 3001;

// MIDDLEWARE
app.use(express.json());

// ROUTES
app.get("/", (req, res) => {
    res.send("Innovate Inc. Login API is running...");
});

// PORT
app.listen(PORT, () => {
    console.log(`Server running on: http://localhost:${PORT}`);
});