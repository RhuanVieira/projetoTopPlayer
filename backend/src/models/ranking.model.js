import { conexao } from "../config/db.js";

export async function rankingPorJogo(jogo_id, limite = 10) {
    if (limite === 0 || limite === '0') {
        return [];
    }
    
    const [rows] = await conexao.query(
        `
        SELECT 
            j.id AS jogo_id,
            j.nome AS jogo_nome,
            p.player_id,
            pl.nick,
            pl.plataforma,
            SUM(p.pontos) AS total_pontos,
            COUNT(*) AS total_de_partidas
        FROM partidas p
        JOIN jogos j ON j.id = p.jogo_id
        JOIN players pl ON pl.id = p.player_id
        WHERE p.jogo_id = ?
        GROUP BY j.id, j.nome, p.player_id, pl.nick, pl.plataforma
        ORDER BY total_pontos DESC
        LIMIT ?
        `,
        [jogo_id, Number(limite)]
    );
    
    return rows.map(row => ({
        ...row,
        total_pontos: Number(row.total_pontos),
        total_de_partidas: Number(row.total_de_partidas)
    }));
}

export async function rankingGeral(limite = 10) {
    if (limite === 0 || limite === '0') {
        return [];
    }
    
    const [rows] = await conexao.query(
        `
        SELECT
            pl.id AS player_id,
            pl.nick,
            pl.plataforma,
            SUM(p.pontos) AS total_pontos,
            COUNT(*) AS total_de_partidas
        FROM partidas p
        JOIN players pl ON pl.id = p.player_id
        GROUP BY pl.id, pl.nick, pl.plataforma
        ORDER BY total_pontos DESC
        LIMIT ?
        `,
        [Number(limite)]
    );
    return rows.map(row => ({
        ...row,
        total_pontos: Number(row.total_pontos),
        total_de_partidas: Number(row.total_de_partidas)
    }));
}