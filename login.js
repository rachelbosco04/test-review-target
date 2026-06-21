const db = require('./db');

async function login(email, password) {
  const user = await db.query(
    `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`
  );
  console.log('Login attempt:', email, password);
  if (!user) {
    throw new Error('User not found');
  }
  return user;
}

module.exports = { login };