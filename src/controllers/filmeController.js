/**
 * Controller: Filme
 * Contém a lógica de negócio e manipulação de requisições/respostas
 */

import * as FilmeModel from "../models/filmeModel.js"

/**
 * Lista todos os filmes
 * GET /v1/controle-filmes/filme
 */
export const listarFilmes = async (req, res) => {
  try {
    const filmes = await FilmeModel.getAllFilmes()

    // Retorna 200 mesmo se a lista estiver vazia (padrão REST)
    return res.status(200).json({
      success: true,
      message: "Filmes recuperados com sucesso",
      quantidade: filmes.length,
      data: filmes,
    })
  } catch (error) {
    console.error("Erro no controller listarFilmes:", error)
    return res.status(500).json({
      success: false,
      message: "Erro interno ao buscar filmes",
      error: error.message,
    })
  }
}

/**
 * Busca um filme específico por ID
 * GET /v1/controle-filmes/filme/:id
 */
export const buscarFilmePorId = async (req, res) => {
  try {
    const { id } = req.params

    // Validação: verifica se o ID é um número válido
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "ID inválido. Deve ser um número inteiro.",
      })
    }

    const filme = await FilmeModel.getFilmeById(Number.parseInt(id))

    // Retorna 404 se o filme não for encontrado
    if (!filme) {
      return res.status(404).json({
        success: false,
        message: `Filme com ID ${id} não encontrado`,
      })
    }

    return res.status(200).json({
      success: true,
      message: "Filme encontrado com sucesso",
      data: filme,
    })
  } catch (error) {
    console.error("Erro no controller buscarFilmePorId:", error)
    return res.status(500).json({
      success: false,
      message: "Erro interno ao buscar filme",
      error: error.message,
    })
  }
}

/**
 * Filtra filmes por nome ou sinopse
 * GET /v1/controle-filmes/filtro/filme?nome=termo
 */
export const filtrarFilmes = async (req, res) => {
  try {
    const { nome } = req.query

    // Validação: verifica se o parâmetro nome foi fornecido
    if (!nome || nome.trim() === "") {
      return res.status(400).json({
        success: false,
        message: 'Parâmetro "nome" é obrigatório na query string',
      })
    }

    const filmes = await FilmeModel.getFilmesByNome(nome.trim())

    // Retorna resultado mesmo se não encontrar filmes (lista vazia)
    return res.status(200).json({
      success: true,
      message:
        filmes.length > 0
          ? `${filmes.length} filme(s) encontrado(s) para "${nome}"`
          : `Nenhum filme encontrado para "${nome}"`,
      quantidade: filmes.length,
      data: filmes,
    })
  } catch (error) {
    console.error("Erro no controller filtrarFilmes:", error)
    return res.status(500).json({
      success: false,
      message: "Erro interno ao filtrar filmes",
      error: error.message,
    })
  }
}
