import { conexao } from "../config/db.js";

export async function listarplayer() {
    const [resultado] = await conexao.query(
        "SELECT id, nick, plataforma, criado_em FROM players"
    );
    return resultado;
}

export async function buscarplayerPorId(id) {
    const [resultado] = await conexao.query(
        `SELECT id, nick, plataforma, criado_em
         FROM players WHERE id = ?`, [id]
    );
    return resultado[0];
}

export async function criarplayer({ nick, plataforma }) {
    const [resultado] = await conexao.query(
        `INSERT INTO players (nick, plataforma)
         VALUES (?, ?)`, [nick, plataforma]
    );
    return resultado.insertId;
}

export async function buscarplayerPorNick(nick) {
    const [resultado] = await conexao.query(
        `SELECT id, nick, plataforma, criado_em 
         FROM players WHERE nick = ?`, [nick]
    );
    return resultado[0];
}

export async function atualizarplayer(id, dados) {
    const campos = [];
    const valores = [];
    
    if (dados.nick !== undefined) {
        campos.push('nick = ?');
        valores.push(dados.nick);
    }
    
    if (dados.plataforma !== undefined) {
        campos.push('plataforma = ?');
        valores.push(dados.plataforma);
    }
    
    if (campos.length === 0) return 0;
    
    valores.push(id);
    const query = `UPDATE players SET ${campos.join(', ')} WHERE id = ?`;
    const [resultado] = await conexao.query(query, valores);
    
    return resultado.affectedRows;
}

export async function excluirplayer(id) {
    const [result] = await conexao.query(
        `DELETE FROM players WHERE id = ?`,
        [id]
    );
    return result.affectedRows > 0;
}