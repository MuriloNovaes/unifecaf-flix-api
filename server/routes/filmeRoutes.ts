import { Router, Request, Response } from "express";
import {
  listAllFilmes,
  getFilmeByIdController,
  filterFilmesController,
} from "../controllers/filmeController";

const router = Router();

/**
 * GET /v1/controle-filmes/filme
 * Lista todos os filmes cadastrados no banco de dados
 */
router.get("/filme", async (req: Request, res: Response) => {
  const result = await listAllFilmes();
  res.status(result.status).json({
    success: result.success,
    data: result.data || null,
    error: result.error || null,
  });
});

/**
 * GET /v1/controle-filmes/filme/:id
 * Busca um filme específico pelo seu ID
 */
router.get("/filme/:id", async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const result = await getFilmeByIdController(id);
  res.status(result.status).json({
    success: result.success,
    data: result.data || null,
    error: result.error || null,
  });
});

/**
 * GET /v1/controle-filmes/filtro/filme?nome=xxx
 * Filtra filmes por nome ou parte do nome/sinopse
 */
router.get("/filtro/filme", async (req: Request, res: Response) => {
  const nome = req.query.nome as string;
  const result = await filterFilmesController(nome);
  res.status(result.status).json({
    success: result.success,
    data: result.data || null,
    error: result.error || null,
  });
});

export default router;
