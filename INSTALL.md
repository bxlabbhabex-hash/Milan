
# Milan Hosting Guide (SQL Pro Edition)

This version includes a secure SQLite3 backend for data persistence.

## 🚀 One-Click Setup
1. Upload all files to your server.
2. Open your terminal in the root directory.
3. Run the installer:
   ```bash
   node install.js
   ```
4. Start the server:
   ```bash
   npm start
   ```

## 📂 Database Security
The database is stored in `milan.db`. On most shared hosting (cPanel), ensure this file is **not** inside the `public_html` folder or use a `.htaccess` rule to deny web access:
```apache
<Files "milan.db">
    Order allow,deny
    Deny from all
</Files>
```

## ⚙️ Shared Hosting Tips
- **Node.js Selector**: Use the cPanel Node.js Selector, set `server.js` as the startup file, and run `npm install`.
- **Environment Variables**: Add `API_KEY` in the Node.js application settings in cPanel.

---
*DESIGNED AND SECURED BY bxSecurity*
