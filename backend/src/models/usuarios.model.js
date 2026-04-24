import { conexao } from "../config/db.js";

export async function listarUsuarios() {
    const [resultado] = await conexao.query(
        "SELECT id, nome, email, criado_em FROM usuarios"
    );
    return resultado;
}

export async function buscarUsuarioPorId(id) {
    const [resultado] = await conexao.query(
        "SELECT id, nome, email, criado_em FROM usuarios WHERE id = ?",
        [id]
    );
    return resultado[0];
}

export async function buscarUsuarioPorEmail(email) {
    const [resultado] = await conexao.query(
        "SELECT id, nome, email, senha_hash, criado_em FROM usuarios WHERE email = ?",
        [email]
    );
    return resultado[0];
}

export async function criarUsuario({ nome, email, senha_hash }) {
    const [resultado] = await conexao.query(
        "INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)",
        [nome, email, senha_hash]
    );
    return resultado.insertId;
}

export async function atualizarUsuario(id, { nome, email }) {
    const [resultado] = await conexao.query(
        "UPDATE usuarios SET nome = ?, email = ? WHERE id = ?",
        [nome, email, id]
    );
    return resultado.affectedRows;
}

export async function excluirUsuario(id) {
    const [resultado] = await conexao.query(
        "DELETE FROM usuarios WHERE id = ?",
        [id]
    );
    return resultado.affectedRows;
}