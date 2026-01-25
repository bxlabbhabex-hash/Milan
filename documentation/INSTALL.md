# Milan Deployment Guide (Shared Hosting Edition)

This document provides instructions for deploying the Milan Matrimonial Platform to standard shared hosting environments (Bluehost, SiteGround, HostGator, etc.) using PHP and MySQL.

## 📋 Prerequisites
- A domain name and hosting account.
- MySQL Database and User (created via cPanel/Plesk).
- FTP/SFTP access or File Manager access.

## 🚀 Installation Steps

### 1. Database Creation
1. Log in to your hosting **cPanel**.
2. Go to **MySQL® Databases**.
3. Create a new database named `milan_db`.
4. Create a new user (e.g., `milan_admin`) with a strong password.
5. Add the user to the database and grant **ALL PRIVILEGES**.

### 2. File Upload
1. Upload all project files to your server's root directory (usually `public_html`).
2. Ensure the directory structure remains intact.

### 3. Automated Setup
1. Open your web browser and navigate to `yourdomain.com/setup.html`.
2. Follow the luxury installation wizard:
   - **Step 1**: Enter the MySQL Host (usually `localhost`), Database Name, Username, and Password.
   - **Step 2**: Provide your Google Gemini API Key.
   - **Step 3**: Click **"Initialize Core"**.
3. The system will automatically:
   - Create all necessary SQL tables.
   - Configure your `db_connect.php`.
   - Seed initial demo accounts.

### 4. Post-Installation Security
1. **CRITICAL**: Delete `setup.html` and `setup.php` from your server immediately after successful installation.
2. Verify that `milan.db` (if present from development) is removed or inaccessible.

## 🛠️ Configuration
- **API Endpoints**: The frontend is pre-configured to communicate with `api.php`.
- **Gemini AI**: Your API Key is securely stored in `db_connect.php` on the server.

## 🆘 Support
For technical assistance regarding database handshakes or node synchronization, contact the Milan Engineering Cluster.

---
*SECURED BY MILAN CENTRAL INTELLIGENCE*