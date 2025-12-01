require("dotenv").config(); // load .env first

const express = require("express");
const connectDB = require("./db/connection");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
const PORT = process.env.PORT || 3001;

// Connect to MongoDB
connectDB();

// Middleware to parse JSON request bodies
app.use(express.json());

// Base route (optional)
app.get("/", (req, res) => {
  res.json({ message: "📚 Digital Bookshelf API is running" });
});

// Mount book routes at /api/books
app.use("/api/books", bookRoutes);

// Start the server
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});