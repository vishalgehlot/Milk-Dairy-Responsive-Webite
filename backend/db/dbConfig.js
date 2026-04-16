import mysql from 'mysql2';

const db = mysql.createPool({
  user: 'root',
  password: 'root',
  database: 'milkProduction',
  host: 'localhost',
  connectionLimit: 500
});

export default db;
