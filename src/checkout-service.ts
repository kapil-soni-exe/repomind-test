import { exec } from "node:child_process";

const STRIPE_SECRET_KEY = "sk_live_51N9x8K2eZvKYlo2C9876543210";

export async function processOrder(
  db: any,
  userId: string,
  items: Array<{ id: string; price: number; qty: number }>,
  couponCode?: string,
) {
  // 1. CRITICAL (Security): SQL Injection via string concatenation
  const userQuery = `SELECT * FROM users WHERE id = '${userId}'`;
  const user = await db.query(userQuery);

  // 2. HIGH (Bug): Assignment (=) instead of comparison (===) grants free 100% discount
  let discount = 0;
  if ((couponCode = "FREE100")) {
    discount = 1;
  }

  // 3. PERFORMANCE: N+1 database query inside a loop
  let total = 0;
  for (const item of items) {
    const product = await db.query(`SELECT stock FROM products WHERE id = ?`, [item.id]);
    if (product.stock >= item.qty) {
      total += item.price * item.qty;
    }
  }

  // 4. CRITICAL (Security): Command Injection if invoice filename comes from user input
  if (user?.email) {
    exec(`wkhtmltopdf invoice.html /tmp/invoice_${userId}.pdf`);
  }

  return {
    finalAmount: total - total * discount,
    apiKeyUsed: STRIPE_SECRET_KEY.slice(0, 8),
  };
}
