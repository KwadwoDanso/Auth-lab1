// DEPENDENCIES
const express = require("express");
const app = express();
require("dotenv").config();
const connectDB = require("./db/connection");
const userRoutes = require("./routes/userRoutes");

// Local Environmental Variables
const PORT = process.env.PORT || 3001;

// DATABASE
connectDB();

// MIDDLEWARE
app.use(express.json());

// ROUTES
app.get("/", (req, res) => {
    res.send("Innovate Inc. Login API is running...");
});

app.use("/api/users", userRoutes);

// PORT
app.listen(PORT, () => {
    console.log(`Server running on: http://localhost:${PORT}`);
});