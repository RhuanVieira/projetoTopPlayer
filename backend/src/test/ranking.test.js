import request from 'supertest';
import app from '../app.js';
import { conexao } from '../config/db.js';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

describe('Testes da API de Ranking', () => {
    let jogoId;
    let playerId1;
    let playerId2;
    let playerId3;
    let partidaId1;
    let partidaId2;
    let partidaId3;
    let partidaId4;
    beforeAll(async () => {
        const [jogo] = await conexao.query(
            'INSERT INTO jogos (nome) VALUES (?)',
            ['Jogo Ranking Teste']
        );
        jogoId = jogo.insertId;
        const [player1] = await conexao.query(
            'INSERT INTO players (nick, plataforma) VALUES (?, ?)',
            [`RankingPlayer1_${Date.now()}`, '1']
        );
        playerId1 = player1.insertId;
        const [player2] = await conexao.query(
            'INSERT INTO players (nick, plataforma) VALUES (?, ?)',
            [`RankingPlayer2_${Date.now()}`, '2']
        );
        playerId2 = player2.insertId;
        const [player3] = await conexao.query(
            'INSERT INTO players (nick, plataforma) VALUES (?, ?)',
            [`RankingPlayer3_${Date.now()}`, '3']
        );
        playerId3 = player3.insertId;
        const [partida1] = await conexao.query(
            'INSERT INTO partidas (jogo_id, player_id, pontos) VALUES (?, ?, ?)',
            [jogoId, playerId1, 100]
        );
        partidaId1 = partida1.insertId;
        const [partida2] = await conexao.query(
            'INSERT INTO partidas (jogo_id, player_id, pontos) VALUES (?, ?, ?)',
            [jogoId, playerId2, 50]
        );
        partidaId2 = partida2.insertId;
        const [partida3] = await conexao.query(
            'INSERT INTO partidas (jogo_id, player_id, pontos) VALUES (?, ?, ?)',
            [jogoId, playerId3, 200]
        );
        partidaId3 = partida3.insertId;
        const [partida4] = await conexao.query(
            'INSERT INTO partidas (jogo_id, player_id, pontos) VALUES (?, ?, ?)',
            [jogoId, playerId1, 50]
        );
        partidaId4 = partida4.insertId;
    });
    afterAll(async () => {
        await conexao.query('DELETE FROM partidas WHERE id IN (?, ?, ?, ?)', 
            [partidaId1, partidaId2, partidaId3, partidaId4]);
        await conexao.query('DELETE FROM players WHERE id IN (?, ?, ?)', 
            [playerId1, playerId2, playerId3]);
        await conexao.query('DELETE FROM jogos WHERE id = ?', [jogoId]);
        await conexao.end();
    });
    describe('GET /ranking/jogo/:jogo_id', () => {

        test('deve retornar ranking para um jogo específico', async () => {
            const response = await request(app)
                .get(`/ranking/jogo/${jogoId}`);
            expect(response.statusCode).toBe(200);
            expect(response.body).toHaveProperty('success', true);
            expect(response.body).toHaveProperty('data');
            expect(response.body).toHaveProperty('total');
            expect(response.body).toHaveProperty('jogo_id', jogoId.toString());
            expect(Array.isArray(response.body.data)).toBe(true);
            expect(response.body.total).toBeGreaterThan(0);
        });

        test('deve retornar ranking ordenado por pontos decrescentes', async () => {
    const response = await request(app)
        .get(`/ranking/jogo/${jogoId}`);

    expect(response.statusCode).toBe(200);
    const pontos = response.body.data.map(item => Number(item.total_pontos));
    for (let i = 0; i < pontos.length - 1; i++) {
        expect(pontos[i]).toBeGreaterThanOrEqual(pontos[i + 1]);
    }
});
        test('deve retornar ranking com limite personalizado via query', async () => {
            const limite = 2;
            const response = await request(app)
                .get(`/ranking/jogo/${jogoId}?limite=${limite}`);
            expect(response.statusCode).toBe(200);
            expect(response.body.data.length).toBeLessThanOrEqual(limite);
        });

        test('deve usar limite padrão 10 quando não especificado', async () => {
            const response = await request(app)
                .get(`/ranking/jogo/${jogoId}`);
            expect(response.statusCode).toBe(200);
            expect(response.body.data.length).toBeLessThanOrEqual(10);
        });

        test('deve retornar 404 quando jogo não tem partidas', async () => {
            const [jogoVazio] = await conexao.query(
                'INSERT INTO jogos (nome) VALUES (?)',
                [`JogoSemPartidas_${Date.now()}`]
            );
            const jogoVazioId = jogoVazio.insertId;
            const response = await request(app)
                .get(`/ranking/jogo/${jogoVazioId}`);
            expect(response.statusCode).toBe(404);
            expect(response.body).toHaveProperty('msg', 'Nenhum ranking encontrado para esse jogo');
            await conexao.query('DELETE FROM jogos WHERE id = ?', [jogoVazioId]);
        });

        test('deve retornar 404 para jogo inexistente', async () => {
            const idInexistente = 999999;
            const response = await request(app)
                .get(`/ranking/jogo/${idInexistente}`);
            expect(response.statusCode).toBe(404);
        });

        test('deve incluir informações do jogador no ranking', async () => {
            const response = await request(app)
                .get(`/ranking/jogo/${jogoId}`);
            expect(response.statusCode).toBe(200);
            const primeiroPlayer = response.body.data[0];
            expect(primeiroPlayer).toHaveProperty('player_id');
            expect(primeiroPlayer).toHaveProperty('nick');
            expect(primeiroPlayer).toHaveProperty('total_pontos');
            expect(primeiroPlayer).toHaveProperty('total_de_partidas');
        });
    });

    describe('GET /ranking/geral', () => {
        test('deve retornar ranking geral de todos os jogos', async () => {
            const response = await request(app)
                .get('/ranking/geral');
            expect(response.statusCode).toBe(200);
            expect(response.body).toHaveProperty('success', true);
            expect(response.body).toHaveProperty('data');
            expect(response.body).toHaveProperty('total');
            expect(Array.isArray(response.body.data)).toBe(true);
        });

        test('deve retornar ranking geral ordenado por total_pontos decrescente', async () => {
            const response = await request(app)
                .get('/ranking/geral');
            expect(response.statusCode).toBe(200);
            const pontos = response.body.data.map(item => item.total_pontos);
            for (let i = 0; i < pontos.length - 1; i++) {
                expect(pontos[i]).toBeGreaterThanOrEqual(pontos[i + 1]);
            }
        });

        test('deve retornar ranking geral com limite personalizado', async () => {
            const limite = 2;
            const response = await request(app)
                .get(`/ranking/geral?limite=${limite}`);
            expect(response.statusCode).toBe(200);
            expect(response.body.data.length).toBeLessThanOrEqual(limite);
        });

        test('deve usar limite padrão 10 quando não especificado', async () => {
            const response = await request(app)
                .get('/ranking/geral');
            expect(response.statusCode).toBe(200);
            expect(response.body.data.length).toBeLessThanOrEqual(10);
        });
    });

    describe('Testes de validação e erros', () => {
        test('deve aceitar limite como string na query', async () => {
            const response = await request(app)
                .get(`/ranking/jogo/${jogoId}?limite=5`);
            expect(response.statusCode).toBe(200);
            expect(response.body.data.length).toBeLessThanOrEqual(5);
        });

        test('deve ignorar limite negativo e usar todos os resultados', async () => {
            const response = await request(app)
                .get(`/ranking/jogo/${jogoId}?limite=-5`);
            expect(response.statusCode).toBe(200);
            expect(response.body.data.length).toBe(3);
        });

        test('deve tratar limite não numérico como padrão', async () => {
            const response = await request(app)
                .get(`/ranking/jogo/${jogoId}?limite=abc`);
            expect(response.statusCode).toBe(200);
            expect(response.body.data.length).toBeLessThanOrEqual(10);
        });

        test('deve aceitar limite zero', async () => {
            const response = await request(app)
                .get(`/ranking/jogo/${jogoId}?limite=0`);
            expect(response.statusCode).toBe(200);
            expect(response.body.data.length).toBe(0);
        });
    });

    describe('Testes de performance e tempo', () => {
        test('deve responder rapidamente para ranking por jogo', async () => {
            const startTime = Date.now();
            const response = await request(app).get(`/ranking/jogo/${jogoId}`);
            const endTime = Date.now();
            const responseTime = endTime - startTime;
            expect(response.statusCode).toBe(200);
            expect(responseTime).toBeLessThan(1000);
            console.log(`Tempo de resposta ranking/jogo: ${responseTime}ms`);
        });

        test('deve responder rapidamente para ranking geral', async () => {
            const startTime = Date.now();
            const response = await request(app).get('/ranking/geral');
            const endTime = Date.now();
            const responseTime = endTime - startTime;
            expect(response.statusCode).toBe(200);
            expect(responseTime).toBeLessThan(1000);
            console.log(`Tempo de resposta ranking/geral: ${responseTime}ms`);
        });
    });
    
    describe('Testes com delay', () => {
        test('deve criar múltiplas partidas e atualizar ranking após delay', async () => {
            const [novoPlayer] = await conexao.query(
                'INSERT INTO players (nick, plataforma) VALUES (?, ?)',
                [`RankingDelay_${Date.now()}`, '4']
            );
            const novoPlayerId = novoPlayer.insertId;
            await conexao.query(
                'INSERT INTO partidas (jogo_id, player_id, pontos) VALUES (?, ?, ?)',
                [jogoId, novoPlayerId, 10]
            );
            await sleep(2000);
            await conexao.query(
                'INSERT INTO partidas (jogo_id, player_id, pontos) VALUES (?, ?, ?)',
                [jogoId, novoPlayerId, 20]
            );
            await sleep(1000);
            const response = await request(app)
                .get(`/ranking/jogo/${jogoId}`);
            expect(response.statusCode).toBe(200);
            const playerNoRanking = response.body.data.find(p => p.player_id === novoPlayerId);
            expect(playerNoRanking).toBeDefined();
            expect(playerNoRanking.total_pontos).toBeGreaterThanOrEqual(30);
            await conexao.query('DELETE FROM partidas WHERE player_id = ?', [novoPlayerId]);
            await conexao.query('DELETE FROM players WHERE id = ?', [novoPlayerId]);
        });
    });
});