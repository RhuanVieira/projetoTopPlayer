import { conexao } from "../config/db.js";

export async function listarPartidas() {
    const [resultado] = await conexao.query(
        `SELECT p.id, p.jogo_id, p.player_id, p.pontos, p.data_partida,
                j.nome as jogo_nome,
                pl.nick as player_nick
         FROM partidas p
         LEFT JOIN jogos j ON j.id = p.jogo_id
         LEFT JOIN players pl ON pl.id = p.player_id
         ORDER BY p.data_partida DESC`
    );
    return resultado;
}

export async function buscarPartidaPorId(id) {
    const [resultado] = await conexao.query(
        `SELECT p.id, p.jogo_id, p.player_id, p.pontos, p.data_partida,
                j.nome as jogo_nome,
                pl.nick as player_nick
         FROM partidas p
         LEFT JOIN jogos j ON j.id = p.jogo_id
         LEFT JOIN players pl ON pl.id = p.player_id
         WHERE p.id = ?`,
        [id]
    );
    return resultado[0];
}

export async function buscarPartidasPorPlayer(player_id) {
    const [resultado] = await conexao.query(
        `SELECT p.id, p.jogo_id, p.player_id, p.pontos, p.data_partida,
                j.nome as jogo_nome
         FROM partidas p
         LEFT JOIN jogos j ON j.id = p.jogo_id
         WHERE p.player_id = ?
         ORDER BY p.data_partida DESC`,
        [player_id]
    );
    return resultado;
}

export async function buscarPartidasPorJogo(jogo_id) {
    const [resultado] = await conexao.query(
        `SELECT p.id, p.jogo_id, p.player_id, p.pontos, p.data_partida,
                pl.nick as player_nick
         FROM partidas p
         LEFT JOIN players pl ON pl.id = p.player_id
         WHERE p.jogo_id = ?
         ORDER BY p.pontos DESC`,
        [jogo_id]
    );
    return resultado;
}

export async function criarPartida({ jogo_id, player_id, pontos }) {
    const [resultado] = await conexao.query(
        `INSERT INTO partidas (jogo_id, player_id, pontos) 
         VALUES (?, ?, ?)`,
        [jogo_id, player_id, pontos]
    );
    return resultado.insertId;
}

export async function atualizarPartida(id, { pontos }) {
    try {
        const pontosInt = parseInt(pontos);
        
        if (isNaN(pontosInt)) {
            throw new Error("Pontos inválidos");
        }
        
        const [resultado] = await conexao.query(
            `UPDATE partidas SET pontos = ? WHERE id = ?`,
            [pontosInt, id]
        );
        return resultado.affectedRows > 0;
    } catch (error) {
        console.error("Erro no model ao atualizar partida:", error);
        throw error;
    }
}

export async function excluirPartida(id) {
    const [resultado] = await conexao.query(
        `DELETE FROM partidas WHERE id = ?`,
        [id]
    );
    return resultado.affectedRows > 0;
}

export async function buscarPontuacaoTotalPlayer(player_id) {
    const [resultado] = await conexao.query(
        `SELECT player_id, SUM(pontos) as total_pontos, COUNT(*) as total_partidas
         FROM partidas
         WHERE player_id = ?
         GROUP BY player_id`,
        [player_id]
    );
    return resultado[0];
}

export async function buscarRankingPorJogo(jogo_id) {
    const [resultado] = await conexao.query(
        `SELECT p.player_id, pl.nick, SUM(p.pontos) as total_pontos, COUNT(*) as total_partidas
         FROM partidas p
         LEFT JOIN players pl ON pl.id = p.player_id
         WHERE p.jogo_id = ?
         GROUP BY p.player_id, pl.nick
         ORDER BY total_pontos DESC`,
        [jogo_id]
    );
    return resultado;
}

export async function buscarRankingGeral() {
    const [resultado] = await conexao.query(
        `SELECT p.player_id, pl.nick, SUM(p.pontos) as total_pontos, COUNT(*) as total_partidas
         FROM partidas p
         LEFT JOIN players pl ON pl.id = p.player_id
         GROUP BY p.player_id, pl.nick
         ORDER BY total_pontos DESC
         LIMIT 10`
    );
    return resultado;
}

export async function buscarJogoPorId(id) {
    const [resultado] = await conexao.query(
        "SELECT id FROM jogos WHERE id = ?",
        [id]
    );
    return resultado[0];
}

export async function buscarPlayerPorId(id) {
    const [resultado] = await conexao.query(
        "SELECT id FROM players WHERE id = ?",
        [id]
    );
    return resultado[0];
}