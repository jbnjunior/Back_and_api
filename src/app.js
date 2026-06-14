/**
 * Configuração principal do Express
 * Define middlewares e rotas da aplicação
 */

import express from "express"
import cors from "cors"
import filmeRoutes from "./routes/filmeRoutes.js"

const app = express()

// =====================================================
// Middlewares
// =====================================================

// Habilita CORS para todas as origens (ajustar em produção)
app.use(cors())

// Parser de JSON para requisições
app.use(express.json())

// Parser de URL encoded para formulários
app.use(express.urlencoded({ extended: true }))

// Middleware de log das requisições
app.use((req, res, next) => {
  const timestamp = new Date().toISOString()
  console.log(`[${timestamp}] ${req.method} ${req.url}`)
  next()
})

// =====================================================
// Rota de health check
// =====================================================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API UniFECAF Flix está online!",
    version: "1.0.0",
    endpoints: {
      listar_todos: "GET /v1/controle-filmes/filme",
      buscar_por_id: "GET /v1/controle-filmes/filme/:id",
      filtrar: "GET /v1/controle-filmes/filtro/filme?nome=termo",
    },
  })
})

// =====================================================
// Rotas da aplicação
// =====================================================
app.use("/v1/controle-filmes", filmeRoutes)

// =====================================================
// Tratamento de rotas não encontradas (404)
// =====================================================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Rota não encontrada",
    path: req.url,
    method: req.method,
  })
})

// =====================================================
// Middleware de tratamento de erros global
// =====================================================
app.use((error, req, res, next) => {
  console.error("Erro não tratado:", error)
  res.status(500).json({
    success: false,
    message: "Erro interno do servidor",
    error: process.env.NODE_ENV === "development" ? error.message : undefined,
  })
})

export default app
