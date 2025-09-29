const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 5000;


app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",      
  password: "root",       
  database: "leads_db",
});

db.connect((err) => {
  if (err) throw err;
  console.log("Connected to MySQL");
});

// API endpoint
app.post("/api/leads", (req, res) => {
  const { name, email, company, phone } = req.body;


  if (!name || !email || !company || !phone) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const sql = "INSERT INTO leads (name, email, company, phone) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, company, phone], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.status(201).json({ message: "Lead saved successfully!" });
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
