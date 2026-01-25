
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, 'milan.db');
const db = new sqlite3.Database(dbPath);

export const initDb = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Users Table
      db.run(`CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE,
        phone_number TEXT UNIQUE,
        password_hash TEXT,
        role TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // Profiles Table
      db.run(`CREATE TABLE IF NOT EXISTS profiles (
        user_id TEXT PRIMARY KEY,
        full_name TEXT,
        age INTEGER,
        gender TEXT,
        religion TEXT,
        location TEXT,
        profession TEXT,
        income TEXT,
        bio TEXT,
        image_url TEXT,
        is_premium BOOLEAN DEFAULT 0,
        membership_level TEXT,
        verification_status TEXT,
        FOREIGN KEY(user_id) REFERENCES users(id)
      )`);

      // NEW: Security Logs
      db.run(`CREATE TABLE IF NOT EXISTS security_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        event TEXT,
        user TEXT,
        level TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      console.log('✅ Milan Secure Core Initialized');
      resolve();
    });
  });
};

export default db;
