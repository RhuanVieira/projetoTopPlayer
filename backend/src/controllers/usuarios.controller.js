import * as usuarioModel from "../models/usuarios.model.js";
import crypto from "crypto";

export async function listar(req, res) {
    const usuarios = await usuarioModel.listarUsuarios();
    res.status(200).json(usuarios);
}

export async function buscarPorId(req, res) {
    const id = req.params.id;
    const usuario = await usuarioModel.buscarUsuarioPorId(id);

    if (!usuario) {
        return res.status(404).json({ msg: "Usuário não encontrado" });
    }
    res.status(200).json(usuario);
}

export async function criar(req, res) {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ msg: "Nome, email e senha são obrigatórios" });
    }

    const usuarioExistente = await usuarioModel.buscarUsuarioPorEmail(email);
    
    if (usuarioExistente) {
        return res.status(409).json({ msg: "Email já cadastrado" });
    }

    const senha_hash = crypto
        .createHash("sha256")
        .update(senha)
        .digest("hex");

    const id = await usuarioModel.criarUsuario({ nome, email, senha_hash });

    return res.status(201).json({
        msg: "Usuário criado com sucesso",
        id: id
    });
}

export async function login(req, res) {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ msg: "Email e senha são obrigatórios" });
    }

    const usuario = await usuarioModel.buscarUsuarioPorEmail(email);

    if (!usuario) {
        return res.status(401).json({ msg: "Credenciais inválidas" });
    }

    const senha_hash = crypto
        .createHash("sha256")
        .update(senha)
        .digest("hex");

    if (senha_hash !== usuario.senha_hash) {
        return res.status(401).json({ msg: "Credenciais inválidas" });
    }

    const token = crypto.randomBytes(24).toString("hex");

    return res.status(200).json({
        msg: "Login realizado com sucesso",
        token,
        usuario: {
            id: usuario.id,
            email: usuario.email,
            nome: usuario.nome
        }
    });
}

export async function atualizar(req, res) {
    try {
        const id = parseInt(req.params.id);
        const { nome, email } = req.body;

        if (isNaN(id)) {
            return res.status(400).json({ msg: "ID inválido" });
        }

        if (nome === undefined && email === undefined) {
            return res.status(400).json({ 
                msg: "Pelo menos um campo (nome ou email) deve ser enviado" 
            });
        }

        const usuarioExiste = await usuarioModel.buscarUsuarioPorId(id);
        if (!usuarioExiste) {
            return res.status(404).json({ msg: "Usuário não encontrado" });
        }

        if (email !== undefined && email !== usuarioExiste.email) {
            const emailExistente = await usuarioModel.buscarUsuarioPorEmail(email);
            if (emailExistente && emailExistente.id !== id) {
                return res.status(409).json({ msg: "Email já está em uso por outro usuário" });
            }
        }

        const dadosAtualizar = {};
        if (nome !== undefined) dadosAtualizar.nome = nome;
        if (email !== undefined) dadosAtualizar.email = email;

        const atualizado = await usuarioModel.atualizarUsuario(id, dadosAtualizar);

        if (atualizado) {
            res.status(200).json({ msg: "Usuário atualizado" });
        } else {
            res.status(400).json({ msg: "Nenhuma alteração realizada" });
        }
    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        res.status(500).json({ msg: "Erro interno do servidor" });
    }
}

export async function excluir(req, res) {
    const id = req.params.id;
    
    const usuarioExiste = await usuarioModel.buscarUsuarioPorId(id);
    console.log('Resultado do buscarUsuarioPorId:', usuarioExiste);
    
    if (!usuarioExiste) {
        console.log('Usuário NÃO encontrado - retornando 404');
        return res.status(404).json({ msg: "Usuário não encontrado" });
    }
    
    const excluido = await usuarioModel.excluirUsuario(id);
    
    if (excluido) {
        res.status(200).json({ msg: "Usuário removido" });
    } else {
        res.status(400).json({ msg: "Erro ao remover usuário" });
    }
}