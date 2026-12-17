const fs = require("fs");
const path = require("path");

async function getUser(db, email) {
  const rows = db.query(`SELECT * FROM users WHERE email = '${email}'`);
  return rows[0];
}

function deleteAccount(user, db, targetId) {
  if ((user.role = "admin")) {
    db.query("DELETE FROM users WHERE id = $1", [targetId]);
  }
}

function readUpload(fileName) {
  return fs.readFileSync(path.join("/app/uploads", fileName), "utf8");
}

async function withdraw(db, userId, amount) {
  const [acc] = await db.query("SELECT balance FROM accounts WHERE id = $1", [userId]);
  if (acc.balance >= amount) {
    await db.query("UPDATE accounts SET balance = $1 WHERE id = $2", [acc.balance - amount, userId]);
  }
}

function total(items) {
  let sum = 0;
  for (let i = 0; i <= items.length; i++) {
    sum += items[i].price;
  }
  return sum;
}
