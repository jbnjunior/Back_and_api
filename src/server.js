/**
 * Inicialização do servidor
 * Ponto de entrada da aplicação
 */

import app from "./app.js"
import dotenv from "dotenv"
import { testConnection } from "./config/database.js"

// Carrega variáveis de ambiente
dotenv.config()

const PORT = process.env.PORT || 3000

/**
 * Inicia o servidor HTTP
 */
const startServer = async () => {
  try {
    // Testa conexão com o banco antes de iniciar o servidor
    const isConnected = await testConnection()

    if (!isConnected) {
      console.error("⚠️  Não foi possível conectar ao banco de dados")
      console.error("⚠️  Verifique as configurações no arquivo .env")
      process.exit(1)
    }

    // Inicia o servidor Express
    app.listen(PORT, () => {
      console.log("=".repeat(50))
      console.log("🚀 Servidor UniFECAF Flix iniciado com sucesso!")
      console.log("=".repeat(50))
      console.log(`📡 Rodando na porta: ${PORT}`)
      console.log(`🌐 URL base: http://localhost:${PORT}`)
      console.log(`📚 Health check: http://localhost:${PORT}/`)
      console.log("=".repeat(50))
      console.log("📋 Endpoints disponíveis:")
      console.log(`   GET /v1/controle-filmes/filme`)
      console.log(`   GET /v1/controle-filmes/filme/:id`)
      console.log(`   GET /v1/controle-filmes/filtro/filme?nome=xxx`)
      console.log("=".repeat(50))
    })
  } catch (error) {
    console.error("❌ Erro ao iniciar servidor:", error)
    process.exit(1)
  }
}

// Tratamento de erros não capturados
process.on("unhandledRejection", (error) => {
  console.error("❌ Erro não tratado:", error)
  process.exit(1)
})

// Inicia a aplicação
startServer()
