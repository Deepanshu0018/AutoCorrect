const express = require("express");
const router = express.Router();

const { correctText } = require("../controllers/correctionController");

// POST /api/correct
router.post("/correct", correctText);

module.exports = router;
