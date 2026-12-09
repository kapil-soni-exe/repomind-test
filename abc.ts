// bug.js
const API_KEY = "sk-live-12345";          // hardcoded secret

function getUser(db, id) {
  return db.query("SELECT * FROM users WHERE id = " + id);   // SQL injection
}

function avg(arr) {
  return arr.reduce((a, b) => a + b) / arr.length;   // empty array pe crash
}
