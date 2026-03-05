// SQLite helper using better-sqlite3
const Database = require("better-sqlite3");
const path = require("path");

// Database file will be created in project root
const dbPath = path.join(__dirname, "database.sqlite");
const db = new Database(dbPath);

// Create users table if not exists (id, name, email unique, password_hash, created_at)
db.prepare(
  `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`
).run();

module.exports = db;
