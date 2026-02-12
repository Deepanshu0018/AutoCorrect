require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");

const correctionRoutes = require("./routes/correctionRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "supersecretkey",
    resave: false,
    saveUninitialized: false,
  }),
);

// EJS Setup

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Make user available in all EJS files
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  next();
});

// Routes

app.use("/", authRoutes);
app.use("/api", correctionRoutes);

// Home Route
app.get("/", (req, res) => {
  res.render("index");
});

// MongoDB Connection

mongoose
  .connect(process.env.ATLASDB_URL)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Failed:", err.message));

// Server Start

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
