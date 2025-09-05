const Word = require("../models/wordModel");

const getQuestion = async (req, res) => {
  try {
    const word = await Word.getRandom();
    res.json({ english: word.english, id: word.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const checkAnswer = async (req, res) => {
  try {
    const { id, answer } = req.body;
    const result = await pool.query("SELECT * FROM words WHERE id=$1", [id]);
    const word = result.rows[0];

    if (!word) return res.status(404).json({ message: "Word not found" });

    const correct = word.german.toLowerCase() === answer.toLowerCase();
    res.json({ correct, correctAnswer: word.german });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getQuestion, checkAnswer };
