import * as rankingModel from "../models/ranking.model.js";

export async function rankingPorJogo(req, res) {
    try {
        const jogo_id = req.params.jogo_id;
        let limite = parseInt(req.query.limite);
        if (limite === 0) {
            return res.status(200).json({
                success: true,
                data: [],
                total: 0,
                jogo_id: jogo_id
            });
        }
        if (isNaN(limite) || limite < 0) {
            limite = 10;
        }

        const ranking = await rankingModel.rankingPorJogo(jogo_id, limite);

        if (!ranking || ranking.length === 0) {
            return res.status(404).json({
                msg: "Nenhum ranking encontrado para esse jogo",
                jogo_id: jogo_id
            });
        }

        res.status(200).json({
            success: true,
            data: ranking,
            total: ranking.length,
            jogo_id: jogo_id
        });
    } catch (error) {
        console.error("Erro no rankingPorJogo:", error);
        res.status(500).json({
            msg: "Erro interno no servidor",
            error: error.message
        });
    }
}

export async function rankingGeral(req, res) {
    try {
        let limite = parseInt(req.query.limite);
        if (limite === 0) {
            return res.status(200).json({
                success: true,
                data: [],
                total: 0
            });
        }
        if (isNaN(limite) || limite < 0) {
            limite = 10;
        }

        const ranking = await rankingModel.rankingGeral(limite);

        if (!ranking || ranking.length === 0) {
            return res.status(404).json({
                msg: "Nenhum ranking geral encontrado"
            });
        }

        res.status(200).json({
            success: true,
            data: ranking,
            total: ranking.length
        });
    } catch (error) {
        console.error("Erro no rankingGeral:", error);
        res.status(500).json({
            msg: "Erro interno no servidor",
            error: error.message
        });
    }
}