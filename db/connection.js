import mysql from "mysql2/promise";

const db = mysql.createPool({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "1234",
    database: "tecstore",
});

try {
    const connection = await db.getConnection();
    console.log("Banco conectado com sucesso!");
    connection.release();
} catch (error) {
    console.error("Erro ao conectar:", error.message);
}

export default db;