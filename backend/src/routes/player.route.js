import { Router } from "express";
import * as playerController from "../controllers/player.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Players
 *   description: Gerenciamento de jogadores
 */

/**
 * @swagger
 * /players:
 *   get:
 *     summary: Lista todos os players
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 */

router.get("/", playerController.listar);
router.get("/:id", playerController.buscarPorId);
router.post("/", playerController.criar);
router.put("/:id", playerController.atualizar);
router.delete("/:id", playerController.excluir);

export default router;