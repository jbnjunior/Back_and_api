/**
 * Rotas: Filmes
 * Define os endpoints da API para operações com filmes
 */

import express from "express"
import * as FilmeController from "../controllers/filmeController.js"

const router = express.Router()

/**
 * @route   GET /v1/controle-filmes/filme
 * @desc    Lista todos os filmes
 * @access  Public
 */
router.get("/filme", FilmeController.listarFilmes)

/**
 * @route   GET /v1/controle-filmes/filme/:id
 * @desc    Busca um filme específico por ID
 * @access  Public
 */
router.get("/filme/:id", FilmeController.buscarFilmePorId)

/**
 * @route   GET /v1/controle-filmes/filtro/filme
 * @desc    Filtra filmes por nome ou sinopse
 * @query   nome - Termo de busca
 * @access  Public
 */
router.get("/filtro/filme", FilmeController.filtrarFilmes)

export default router
