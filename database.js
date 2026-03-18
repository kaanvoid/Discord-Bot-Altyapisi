const Database = require("better-sqlite3");
const db = new Database("messages.db");

// Tablo yoksa oluştur
db.prepare(`
  CREATE TABLE IF NOT EXISTS messages (
    userId TEXT PRIMARY KEY,
    count INTEGER DEFAULT 0
  )
`).run();

module.exports = db;