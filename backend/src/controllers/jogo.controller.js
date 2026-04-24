import * as jogoModel from "../models/jogo.model.js";

export async function listar(req, res) {
    const jogos = await jogoModel.listarjogo();
    res.status(200).json(jogos);
}

export async function buscarPorId(req, res) {
    const id = req.params.id;
    const jogo = await jogoModel.buscarjogoPorId(id);
    
    if(!jogo) {
        return res.status(404).json({ msg: "Jogo não encontrado" });
    }   
    res.status(200).json(jogo);   
}

export async function criar(req, res) {
    const { nome, genero } = req.body;
    
    if(!nome || !genero) {
        return res.status(400).json({ msg: "nome e gênero são obrigatórios" });
    }
    
    try {
        const id = await jogoModel.criarjogo({ nome, genero });
        return res.status(201).json({ msg: "Jogo criado com sucesso", id });
    } catch (error) {
        if (error.message.includes("já existe")) {
            return res.status(409).json({ msg: error.message });
        }
        return res.status(500).json({ msg: "Erro interno do servidor", error: error.message });
    }
}

export async function atualizar(req, res) {
    const id = req.params.id;
    const { nome, genero } = req.body;
    
    if(!nome || !genero) {
        return res.status(400).json({ msg: "nome e gênero são obrigatórios" });
    }
    
    try {
        const atualizado = await jogoModel.atualizarjogo(id, { nome, genero });
        
        if (!atualizado) {
            return res.status(404).json({ msg: "Jogo não encontrado" });
        }
        
        return res.status(200).json({ msg: "Jogo atualizado com sucesso" });
    } catch (error) {
        if (error.message.includes("já existe")) {
            return res.status(409).json({ msg: error.message });
        }
        return res.status(500).json({ msg: "Erro interno do servidor", error: error.message });
    }
}

export async function excluir(req, res) {
    const id = req.params.id;
    
    const excluido = await jogoModel.excluirjogo(id);
    
    if (!excluido) {
        return res.status(404).json({ msg: "Jogo não encontrado" });
    }
    
    res.status(200).json({ msg: "Jogo excluído com sucesso" });
}