const pool = require("../config/db");

const Word = {
  getRandom: async () => {
    const result = await pool.query("SELECT * FROM words ORDER BY RANDOM() LIMIT 1");
    return result.rows[0];
  }
};

module.exports = Word;
