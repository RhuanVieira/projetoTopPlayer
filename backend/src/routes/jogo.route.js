import express from "express";
import * as jogoController from "../controllers/jogo.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Jogos
 */

router.get("/", jogoController.listar);
router.get("/:id", jogoController.buscarPorId);
router.post("/", jogoController.criar);
router.put("/:id", jogoController.atualizar);
router.delete("/:id", jogoController.excluir);

export default router;