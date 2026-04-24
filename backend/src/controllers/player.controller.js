import * as playerModel from "../models/player.model.js";

export async function listar(req, res) {
    try {
        const players = await playerModel.listarplayer();
        res.status(200).json(players);
    } catch (error) {
        console.error('Erro ao listar players:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
}

export async function buscarPorId(req, res) {
    try {
        const id = req.params.id;
        const player = await playerModel.buscarplayerPorId(id);
        
        if (!player) {
            return res.status(404).json({ msg: "Player não encontrado" });
        }
        
        res.status(200).json(player);
    } catch (error) {
        console.error('Erro ao buscar player:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
}

export async function criar(req, res) {
    try {
        const { nick, plataforma } = req.body;
        
        if (!nick || !plataforma) {
            return res.status(400).json({ msg: "Nick e plataforma são obrigatórios" });
        }
        
        const nickExistente = await playerModel.buscarplayerPorNick(nick);
        if (nickExistente) {
            return res.status(409).json({ msg: "Nick já está em uso" });
        }
        
        const id = await playerModel.criarplayer({ nick, plataforma });
        
        res.status(201).json({ 
            msg: "Player criado com sucesso",
            id: id 
        });
    } catch (error) {
        console.error('Erro ao criar player:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
}

export async function atualizar(req, res) {
    try {
        const id = parseInt(req.params.id);
        const { nick, plataforma } = req.body;

        if (isNaN(id)) {
            return res.status(400).json({ msg: "ID inválido" });
        }

        if (nick === undefined && plataforma === undefined) {
            return res.status(400).json({ 
                msg: "Pelo menos um campo (nick ou plataforma) deve ser enviado" 
            });
        }

        const playerExiste = await playerModel.buscarplayerPorId(id);
        if (!playerExiste) {
            return res.status(404).json({ msg: "Player não encontrado" });
        }

        if (nick !== undefined && nick !== playerExiste.nick) {
            const nickExistente = await playerModel.buscarplayerPorNick(nick);
            if (nickExistente && nickExistente.id !== id) {
                return res.status(409).json({ msg: "Nick já está em uso por outro player" });
            }
        }

        const dadosAtualizar = {};
        if (nick !== undefined) dadosAtualizar.nick = nick;
        if (plataforma !== undefined) dadosAtualizar.plataforma = plataforma;

        const atualizado = await playerModel.atualizarplayer(id, dadosAtualizar);

        if (atualizado > 0) {
            res.status(200).json({ msg: "Player atualizado" });
        } else {
            res.status(400).json({ msg: "Nenhuma alteração realizada" });
        }
    } catch (error) {
        console.error('Erro ao atualizar player:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
}

export async function excluir(req, res) {
    try {
        const id = req.params.id;
        
        const playerExiste = await playerModel.buscarplayerPorId(id);
        
        if (!playerExiste) {
            return res.status(404).json({ msg: "Player não encontrado" });
        }
        
        const excluido = await playerModel.excluirplayer(id);
        
        if (excluido) {
            res.status(200).json({ msg: "Player removido com sucesso" });
        } else {
            res.status(400).json({ msg: "Erro ao remover player" });
        }
    } catch (error) {
        console.error('Erro ao excluir player:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
}

export async function buscarPorPlayer(req, res) {
    try {
        const player_id = req.params.player_id;
        res.status(200).json({ msg: `Buscando por player ID: ${player_id}` });
    } catch (error) {
        console.error('Erro ao buscar por player:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
}

export async function buscarPorJogo(req, res) {
    try {
        const jogo_id = req.params.jogo_id;
        res.status(200).json({ msg: `Buscando por jogo ID: ${jogo_id}` });
    } catch (error) {
        console.error('Erro ao buscar por jogo:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
}