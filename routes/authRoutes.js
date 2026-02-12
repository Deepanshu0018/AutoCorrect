const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");

const router = express.Router();

// ======================
// Render Register Page
// ======================
router.get("/register", (req, res) => {
  res.render("users/signup");
});

// ======================
// Render Login Page
// ======================
router.get("/login", (req, res) => {
  res.render("users/login");
});

// ======================
// Register Logic
// ======================
router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.send("Username already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      username,
      password: hashedPassword,
    });

    res.redirect("/login");
  } catch (error) {
    console.error(error);
    res.send("Something went wrong");
  }
});

// ======================
// Login Logic
// ======================
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user) {
      return res.send("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.send("Incorrect password");
    }

    req.session.user = user;
    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.send("Something went wrong");
  }
});

// ======================
// Logout
// ======================
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

module.exports = router;
