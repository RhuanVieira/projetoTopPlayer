import express from "express";
import { rankingPorJogo, rankingGeral } from "../controllers/ranking.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Ranking
 */

router.get("/jogo/:jogo_id", rankingPorJogo);
router.get("/geral", rankingGeral);

export default router;