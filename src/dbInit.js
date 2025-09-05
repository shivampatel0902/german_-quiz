const pool = require("./config/db");

const createTables = async () => {
  try {
    // Users table
    // await pool.query(`
    //   CREATE TABLE IF NOT EXISTS users (
    //     id SERIAL PRIMARY KEY,
    //     username VARCHAR(50) UNIQUE NOT NULL,
    //     password VARCHAR(255) NOT NULL
    //   );
    // `);

    // Words table
    // await pool.query(`
    //   CREATE TABLE IF NOT EXISTS words (
    //     id SERIAL PRIMARY KEY,
    //     english VARCHAR(100) NOT NULL,
    //     german VARCHAR(100) NOT NULL
    //   );
    // `);

    await pool.query(`
      INSERT INTO words (english, german) VALUES
      ('Apple', 'Apfel'),
      ('Book', 'Buch'),
      ('House', 'Haus'),
      ('Car', 'Auto'),
      ('Dog', 'Hund')
      ON CONFLICT DO NOTHING;
    `);
    console.log("✅ Tables created successfully");
    process.exit(0);
    
  } catch (err) {
    console.error("❌ Error creating tables:", err.message);
    process.exit(1);
  }
};

createTables();


