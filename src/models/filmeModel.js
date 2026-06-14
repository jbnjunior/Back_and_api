/**
 * Model: Filme
 * Responsável por todas as operações de banco de dados relacionadas a filmes
 */

import pool from "../config/database.js"

/**
 * Busca todos os filmes cadastrados
 * @returns {Promise<Array>} Lista de filmes
 */
export const getAllFilmes = async () => {
  try {
    const [rows] = await pool.query("SELECT * FROM filmes ORDER BY data_lancamento DESC")
    return rows
  } catch (error) {
    throw new Error(`Erro ao buscar filmes: ${error.message}`)
  }
}

/**
 * Busca um filme específico por ID
 * @param {number} id - ID do filme
 * @returns {Promise<Object|null>} Dados do filme ou null se não encontrado
 */
export const getFilmeById = async (id) => {
  try {
    const [rows] = await pool.query("SELECT * FROM filmes WHERE id = ?", [id])
    return rows.length > 0 ? rows[0] : null
  } catch (error) {
    throw new Error(`Erro ao buscar filme por ID: ${error.message}`)
  }
}

/**
 * Filtra filmes por nome ou sinopse
 * Realiza busca case-insensitive em ambos os campos
 * @param {string} termo - Termo de busca
 * @returns {Promise<Array>} Lista de filmes encontrados
 */
export const getFilmesByNome = async (termo) => {
  try {
    const searchTerm = `%${termo}%`
    const [rows] = await pool.query("SELECT * FROM filmes WHERE nome LIKE ? OR sinopse LIKE ? ORDER BY nome ASC", [
      searchTerm,
      searchTerm,
    ])
    return rows
  } catch (error) {
    throw new Error(`Erro ao filtrar filmes: ${error.message}`)
  }
}
