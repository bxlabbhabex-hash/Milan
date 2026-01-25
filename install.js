
import { initDb } from './database.js';
import db from './database.js';
import bcrypt from 'bcryptjs';

async function seedUser(email, phone, password, role, fullName) {
  return new Promise(async (resolve, reject) => {
    db.get("SELECT * FROM users WHERE email = ? OR phone_number = ?", [email, phone], async (err, row) => {
      if (err) return reject(err);
      if (!row) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const id = role.toLowerCase().replace(' ', '-') + '-' + Math.random().toString(36).substr(2, 5);
        
        db.run(`INSERT INTO users (id, email, phone_number, password_hash, role) VALUES (?, ?, ?, ?, ?)`, 
          [id, email, phone, hashedPassword, role], (err) => {
            if (err) return reject(err);
            db.run(`INSERT INTO profiles (user_id, full_name, is_premium) VALUES (?, ?, ?)`,
              [id, fullName, role === 'Admin' ? 1 : 0], (err) => {
                if (err) return reject(err);
                console.log(`✅ ${role} Seeded: ${email} (${phone}) / ${password}`);
                resolve();
              });
          });
      } else {
        resolve();
      }
    });
  });
}

async function install() {
  console.log('✨ Initializing Milan Secure Demo Environment...');
  
  try {
    await initDb();
    
    // Seed Demo Roles with Phone Numbers
    await seedUser('admin@demo.com', '+919999999999', 'admin123', 'Admin', 'Demo Administrator');
    await seedUser('vip@demo.com', '+918888888888', 'vip123', 'VIP Consultant', 'Demo Consultant');
    await seedUser('customer@demo.com', '+917777777777', 'customer123', 'Customer', 'Demo Customer');

    if (!process.env.API_KEY) {
      console.warn('⚠️  Security Warning: AI Intelligence (API_KEY) is missing.');
    }

    console.log('🚀 Installation Verified. Platform ready for "npm start".');
  } catch (e) {
    console.error('❌ Installation Failed:', e);
  }
}

install();
