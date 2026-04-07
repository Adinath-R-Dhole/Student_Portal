const path = require("path");
const express = require("express");
const dotenv = require("dotenv");
const { Pool } = require("pg");

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required. Copy .env.example to .env and set your Postgres connection string.");
}

const pool = new Pool({
  connectionString: databaseUrl,
});

async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS students (
      id SERIAL PRIMARY KEY,
      student_id VARCHAR(50) NOT NULL UNIQUE,
      full_name VARCHAR(120) NOT NULL,
      email VARCHAR(120),
      phone VARCHAR(30),
      branch VARCHAR(80) NOT NULL,
      city VARCHAR(80) NOT NULL,
      state_name VARCHAR(80),
      address TEXT NOT NULL,
      postal_code VARCHAR(20),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ ok: false, message: "Database connection failed." });
  }
});

app.get("/api/students", async (_req, res) => {
  try {
    const result = await pool.query(
      `SELECT student_id, full_name, email, phone, branch, city, state_name, address, postal_code, created_at
       FROM students
       ORDER BY created_at DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Fetch students failed:", error);
    res.status(500).json({ message: "Unable to load student records." });
  }
});

app.post("/api/students", async (req, res) => {
  const {
    studentId,
    fullName,
    email,
    phone,
    branch,
    city,
    stateName,
    address,
    postalCode,
  } = req.body;

  if (!studentId || !fullName || !branch || !city || !address) {
    return res.status(400).json({
      message: "Student ID, full name, branch, city, and address are required.",
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO students
        (student_id, full_name, email, phone, branch, city, state_name, address, postal_code)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING student_id, full_name, email, phone, branch, city, state_name, address, postal_code, created_at`,
      [
        studentId.trim(),
        fullName.trim(),
        email?.trim() || null,
        phone?.trim() || null,
        branch.trim(),
        city.trim(),
        stateName?.trim() || null,
        address.trim(),
        postalCode?.trim() || null,
      ]
    );

    res.status(201).json({
      message: "Student saved successfully.",
      student: result.rows[0],
    });
  } catch (error) {
    console.error("Save student failed:", error);

    if (error.code === "23505") {
      return res.status(409).json({ message: "That student ID already exists." });
    }

    res.status(500).json({ message: "Unable to save student right now." });
  }
});

initializeDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Student portal running on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("Database initialization failed:", error);
    process.exit(1);
  });
