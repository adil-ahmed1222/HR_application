# Login Demo (Node + Express + SQLite + JWT)

Project structure
```
login-demo/
├─ package.json
├─ server.js
├─ db.js
├─ .env.example
├─ public/
│  ├─ index.html
│  ├─ signup.html
│  ├─ signin.html
│  ├─ profile.html
│  ├─ script.js
│  └─ assets/
│     └─ styles.css
└─ README.md
```

Quick install & run
1. Clone or create folder and save files.
2. Install:
   - npm install
3. Start server:
   - On Linux / Mac:
     - export JWT_SECRET="your_secret_here"
     - npm start
   - On Windows (PowerShell):
     - $env:JWT_SECRET="your_secret_here"
     - npm start
   - Alternatively set env in your system. If not set, a dev secret is used (not secure).

Open in browser:
- http://localhost:3000

Manual test steps
1. Open http://localhost:3000
2. Click "Sign Up" → create user (name, email, password)
3. Click "Sign In" → enter credentials, click Sign In (token stored in localStorage)
4. After sign-in you are redirected to profile (or open /profile.html) — profile page will fetch /api/profile with the JWT and display user info.
5. Click Logout to clear token.

Notes & security
- For demo we store JWT in localStorage. In production prefer httpOnly secure cookies to protect against XSS.
- Production checklist: HTTPS, strong JWT_SECRET, httpOnly cookies, rate limiting, input sanitization, proper CORS, set secure cookie flags.
- To change bcrypt cost: modify BCRYPT_ROUNDS in server.js.
- To change JWT secret/expiry: set JWT_SECRET env var and modify JWT_EXPIRES_IN in server.js.

Done — project is ready to run locally.
