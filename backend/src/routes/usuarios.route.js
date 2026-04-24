import { Router } from "express";
import * as usuariosController from "../controllers/usuarios.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Usuarios
 */

router.post("/login", usuariosController.login);
router.get("/", usuariosController.listar);
router.get("/:id", usuariosController.buscarPorId);
router.post("/", usuariosController.criar);
router.put("/:id", usuariosController.atualizar);
router.delete("/:id", usuariosController.excluir);

export default router;