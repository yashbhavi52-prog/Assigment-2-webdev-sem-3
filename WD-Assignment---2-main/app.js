
import express from "express";
import logger from "./middleware/logger.js";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();

// Built-in middleware
app.use(express.json());

// Custom logger middleware
app.use(logger);

// Home route
app.get("/", (req, res) => {
    res.status(200).send("Student Management API is Running!");
});

// Student routes
app.use("/students", studentRoutes);

// Handle undefined routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
