
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import db, { initDb } from './database.js';
import cors from 'cors';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

initDb();

const logSecurityEvent = (event, user = 'System', level = 'Info') => {
  const time = new Date().toISOString();
  console.log(`[SECURITY] [${level}] [${time}] ${user}: ${event}`);
  db.run(`INSERT INTO security_logs (event, user, level) VALUES (?, ?, ?)`, [event, user, level]);
};

// --- AUTH ENDPOINTS ---

app.post('/api/auth/login', (req, res) => {
  const { email, password, role } = req.body;
  
  db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
    if (err) return res.status(500).json({ error: 'DB handshaking failure' });
    if (!user) {
      logSecurityEvent(`Failed login (Not Found): ${email}`, 'Guest', 'Warning');
      return res.status(401).json({ error: 'Identity mismatch' });
    }

    if (role && user.role !== role) {
      logSecurityEvent(`Impersonation probe: ${email} attempted ${role}`, email, 'Alert');
      return res.status(401).json({ error: 'Unauthorized Role' });
    }

    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      logSecurityEvent(`Password mismatch: ${email}`, email, 'Warning');
      return res.status(401).json({ error: 'Identity mismatch' });
    }

    const token = Buffer.from(`${user.role}:${user.email}`).toString('base64');
    logSecurityEvent(`Successful Login: ${user.email}`, user.email, 'Success');
    res.json({ token, role: user.role, email: user.email, id: user.id });
  });
});

app.post('/api/auth/change-password', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'Secret missing' });
  
  const [role, email] = Buffer.from(authHeader, 'base64').toString().split(':');
  const { currentPassword, newPassword } = req.body;

  db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
    if (err || !user) return res.status(401).json({ error: 'Account context lost' });
    
    const isValid = await bcrypt.compare(currentPassword, user.password_hash);
    if (!isValid) return res.status(401).json({ error: 'Current phrase incorrect' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(newPassword, salt);
    
    db.run(`UPDATE users SET password_hash = ? WHERE email = ?`, [hashed, email], (err) => {
      if (err) return res.status(500).json({ error: 'Update rejected by core' });
      logSecurityEvent(`Password rotated`, email, 'Info');
      res.json({ success: true });
    });
  });
});

// --- ADMIN / USER MANAGEMENT ENDPOINTS ---

app.get('/api/admin/users', (req, res) => {
  // Joined query to get both user credentials and profile details
  db.all(`
    SELECT u.id, u.email, u.role, p.full_name, p.age, p.gender, p.religion, 
           p.location, p.profession, p.image_url, p.is_premium, 
           p.membership_level, p.verification_status, p.bio
    FROM users u
    LEFT JOIN profiles p ON u.id = p.user_id
  `, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

app.post('/api/admin/update-user-status', (req, res) => {
  const { userId, status } = req.body;
  db.run(`UPDATE profiles SET verification_status = ? WHERE user_id = ?`, [status, userId], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    logSecurityEvent(`User ${userId} status updated to ${status}`, 'Admin', 'Info');
    res.json({ success: true });
  });
});

app.get('/api/admin/logs', (req, res) => {
  db.all(`SELECT * FROM security_logs ORDER BY created_at DESC LIMIT 50`, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

// --- SPA FALLBACK ---

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🛡️  MILAN CORE SECURED ON PORT ${PORT}`);
});
