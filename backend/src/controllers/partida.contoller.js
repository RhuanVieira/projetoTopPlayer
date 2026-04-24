import * as partidaModel from "../models/partida.model.js";

export const listarPartidas = async (req, res) => {
    try {
        const partidas = await partidaModel.listarPartidas();
        res.status(200).json(partidas);
    } catch (error) {
        console.error('Erro ao listar partidas:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
};

export const buscarPartidaPorId = async (req, res) => {
    const { id } = req.params;
    
    try {
        const partida = await partidaModel.buscarPartidaPorId(id);
        
        if (!partida) {
            return res.status(404).json({ msg: "Partida não encontrada" });
        }
        
        res.status(200).json(partida);
    } catch (error) {
        console.error('Erro ao buscar partida:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
};

export const buscarPartidasPorPlayer = async (req, res) => {
    const { player_id } = req.params;
    
    try {
        const partidas = await partidaModel.buscarPartidasPorPlayer(player_id);
        
        if (partidas.length === 0) {
            return res.status(404).json({ msg: "Nenhuma partida encontrada para este player" });
        }
        
        res.status(200).json(partidas);
    } catch (error) {
        console.error('Erro ao buscar partidas do player:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
};

export const buscarPartidasPorJogo = async (req, res) => {
    const { jogo_id } = req.params;
    
    try {
        const partidas = await partidaModel.buscarPartidasPorJogo(jogo_id);
        
        if (partidas.length === 0) {
            return res.status(404).json({ msg: "Nenhuma partida encontrada para este jogo" });
        }
        
        res.status(200).json(partidas);
    } catch (error) {
        console.error('Erro ao buscar partidas do jogo:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
};

export const criarPartida = async (req, res) => {
    const { jogo_id, player_id, pontos } = req.body;

    if (!jogo_id || !player_id || pontos === undefined) {
        return res.status(400).json({ msg: "jogo_id, player_id e pontos são obrigatórios" });
    }
    try {
        const jogo = await partidaModel.buscarJogoPorId(jogo_id);
        if (!jogo) {
            return res.status(400).json({ msg: "jogo_id não existe" });
        }
        const player = await partidaModel.buscarPlayerPorId(player_id);
        if (!player) {
            return res.status(400).json({ msg: "player_id não existe" });
        }
        const id = await partidaModel.criarPartida({ jogo_id, player_id, pontos });
        res.status(201).json({ 
            id: id,
            msg: "Partida registrada com sucesso" 
        });
    } catch (error) {
        console.error('Erro ao criar partida:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
};

export const atualizarPartida = async (req, res) => {
    const { id } = req.params;
    const { pontos } = req.body;
    
    if (pontos === undefined) {
        return res.status(400).json({ msg: "Pontos são obrigatórios" });
    }
    try {
        const partidaExiste = await partidaModel.buscarPartidaPorId(id);
        
        if (!partidaExiste) {
            return res.status(404).json({ msg: "Partida não encontrada" });
        }
        const atualizado = await partidaModel.atualizarPartida(id, { pontos });
        if (atualizado) {
            res.status(200).json({ msg: "Partida atualizada com sucesso" });
        } else {
            res.status(400).json({ msg: "Nenhuma alteração realizada" });
        }
    } catch (error) {
        console.error('Erro ao atualizar partida:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
};

export const excluirPartida = async (req, res) => {
    const { id } = req.params;
    
    try {
        const excluido = await partidaModel.excluirPartida(id);
        
        if (!excluido) {
            return res.status(404).json({ msg: "Partida não encontrada" });
        }
        
        res.status(200).json({ msg: "Partida removida com sucesso" });
    } catch (error) {
        console.error('Erro ao excluir partida:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
};