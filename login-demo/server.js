// Simple Express server with JWT auth and SQLite (better-sqlite3)
// Change JWT_SECRET below via environment variable or .env in your environment.
// Change BCRYPT_ROUNDS to adjust hashing cost (higher is more secure but slower).
const express = require("express");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

// Security/config (change in production via env vars)
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me"; // <- change in production
const JWT_EXPIRES_IN = "2h"; // token expiry, change as needed
const BCRYPT_ROUNDS = 10; // bcrypt rounds, increase for production (e.g. 12-14)

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
// Serve static frontend
app.use(express.static(path.join(__dirname, "public")));

// Helper: create JWT
function createToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

// Auth middleware: reads Authorization header "Bearer <token>" or cookie "token"
function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  let token = null;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.slice(7);
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }
  if (!token) return res.status(401).json({ error: "Missing token" });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

/*
 API: POST /api/signup
 - Validate name, email, password
 - Hash password with bcrypt
 - Store user in SQLite (email unique)
*/
app.post("/api/signup", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: "name, email and password are required" });
  }
  if (typeof password !== "string" || password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  }

  try {
    // Check existing email
    const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email.toLowerCase());
    if (existing) {
      return res.status(409).json({ error: "Email already in use" });
    }

    // Hash password
    const password_hash = await bcrypt.hash(password, BCRYPT_ROUNDS);

    // Insert user (parameterized)
    const stmt = db.prepare("INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)");
    const info = stmt.run(name, email.toLowerCase(), password_hash);

    return res.json({ success: true, id: info.lastInsertRowid });
  } catch (err) {
    console.error("signup err:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

/*
 API: POST /api/signin
 - Validate email and password
 - Compare password hash
 - Return JWT
*/
app.post("/api/signin", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "email and password required" });

  try {
    const row = db.prepare("SELECT id, name, email, password_hash, created_at FROM users WHERE email = ?").get(email.toLowerCase());
    if (!row) return res.status(401).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, row.password_hash);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    // Create token payload (do not include password_hash)
    const payload = { id: row.id, name: row.name, email: row.email };
    const token = createToken(payload);

    // For demo, we return token in JSON. In production prefer httpOnly secure cookies.
    // To set cookie instead: res.cookie('token', token, { httpOnly: true, secure: true });
    return res.json({ token });
  } catch (err) {
    console.error("signin err:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

/*
 Protected route: GET /api/profile
 - Uses authMiddleware to verify JWT
*/
app.get("/api/profile", authMiddleware, (req, res) => {
  // req.user set by middleware
  const { id } = req.user || {};
  try {
    const row = db.prepare("SELECT id, name, email, created_at FROM users WHERE id = ?").get(id);
    if (!row) return res.status(404).json({ error: "User not found" });
    return res.json({ user: row });
  } catch (err) {
    console.error("profile err:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Fallback to serve index.html for other routes (optional)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

/*
 Notes:
 - JWT_SECRET: change via environment variable for production.
 - JWT_EXPIRES_IN: adjust token lifetime.
 - BCRYPT_ROUNDS: increase to 12 or 14 in production for more security.
 - Production: use HTTPS, httpOnly cookies, strong secret, rate-limiting, input sanitization, CSRF protection.
*/

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
