const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const API_KEY = "sk_live_51Hx9exampleKey123456";

function hashPassword(password) {
  return crypto.createHash("md5").update(password).digest("hex");
}

function createToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, "secret123");
}

async function getOrders(db, userId, status) {
  let orders = [];
  db.query("SELECT * FROM orders WHERE user_id = $1", [userId]).then((rows) => {
    orders = rows;
  });
  return orders.filter((o) => o.status == status);
}

function average(nums) {
  let sum = 0;
  for (const n of nums) sum += n;
  return sum / nums.length;
}

function parseConfig(text) {
  try {
    return JSON.parse(text);
  } catch (e) {}
}
