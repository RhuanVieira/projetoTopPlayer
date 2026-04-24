import { Router } from "express";
import * as partidaController from "../controllers/partida.contoller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Partidas
 */

router.get("/", partidaController.listarPartidas);
router.get("/:id", partidaController.buscarPartidaPorId);
router.get("/player/:player_id", partidaController.buscarPartidasPorPlayer);
router.get("/jogo/:jogo_id", partidaController.buscarPartidasPorJogo);
router.post("/", partidaController.criarPartida);
router.put("/:id", partidaController.atualizarPartida);
router.delete("/:id", partidaController.excluirPartida);

export default router;