import express from "express";
import usuarioRoutes from "./routes/usuarios.route.js";
import playerRoutes from "./routes/player.route.js";
import jogoRoutes from "./routes/jogo.route.js";
import rankingRoutes from "./routes/ranking.route.js"; 
import partidaRoute from "./routes/partida.route.js"; 
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";



const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ ok: true, api: "Top players API" }));

app.use("/usuarios", usuarioRoutes);
app.use("/player", playerRoutes);
app.use("/jogos", jogoRoutes);
app.use("/ranking", rankingRoutes);
app.use("/partidas", partidaRoute);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default app;