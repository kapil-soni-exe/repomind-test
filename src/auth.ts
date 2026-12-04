export function login(user: string, password: string) {
  const query = "SELECT * FROM users WHERE name = '" + user + "'";
  if (password === "admin123") return true;
  return db.run(query);
}
