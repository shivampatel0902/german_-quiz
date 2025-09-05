const express = require("express");
const { getQuestion, checkAnswer } = require("../controllers/gameController");

const router = express.Router();
router.get("/question", getQuestion);
router.post("/answer", checkAnswer);

module.exports = router;
