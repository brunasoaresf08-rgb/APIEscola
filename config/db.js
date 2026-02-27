import mysql from "mysql2/promise";
 const db = await mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "dbescola",
  port: 3306,
});

console.log("✅ Conectado ao banco de dados dbescola!");

export default db 