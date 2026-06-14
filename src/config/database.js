/**
 * Configuração da conexão com o banco de dados MySQL
 * Utiliza mysql2/promise para suporte a async/await
 */

import mysql from "mysql2/promise"
import dotenv from "dotenv"

// Carrega variáveis de ambiente
dotenv.config()

/**
 * Pool de conexões com o MySQL
 * Gerencia múltiplas conexões de forma eficiente
 */
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "unifecaf_flix",
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

/**
 * Testa a conexão com o banco de dados
 * @returns {Promise<boolean>} true se conectado com sucesso
 */
export const testConnection = async () => {
  try {
    const connection = await pool.getConnection()
    console.log("✅ Conexão com MySQL estabelecida com sucesso!")
    connection.release()
    return true
  } catch (error) {
    console.error("❌ Erro ao conectar com MySQL:", error.message)
    return false
  }
}

export default pool
