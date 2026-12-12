const express = require("express");
const noteRoutes = require("./routes/noteRoutes");

const app = express();
const PORT = process.env.PORT || 5002;

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {

    res.send("Welcome to Notes REST API");
});

// Notes API routes
app.use("/api/notes", noteRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});