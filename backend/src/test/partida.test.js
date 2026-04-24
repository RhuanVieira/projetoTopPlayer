import request from 'supertest';
import app from '../app.js';
import { conexao } from '../config/db.js';

describe('Teste de criação de partida', () => {
    let jogoId;
    let playerId;
    
    beforeAll(async () => {
        const [jogos] = await conexao.query('SELECT id FROM jogos LIMIT 1');
        if (jogos.length > 0) {
            jogoId = jogos[0].id;
        } else {
            const [result] = await conexao.query(
                'INSERT INTO jogos (nome) VALUES (?)',
                ['Jogo Teste']
            );
            jogoId = result.insertId;
        }

        const [players] = await conexao.query('SELECT id FROM players LIMIT 1');
        if (players.length > 0) {
            playerId = players[0].id;
        } else {
            const [result] = await conexao.query(
                'INSERT INTO players (nick, email) VALUES (?, ?)',
                ['Player Teste', `teste_${Date.now()}@email.com`]
            );
            playerId = result.insertId;
        }
    });

    afterAll(async () => {
        await conexao.end();
    });

    it('deve aceitar pontos negativos (derrota/perda)', async () => {
        const response = await request(app)
            .post('/partidas')
            .send({
                jogo_id: jogoId,     
                player_id: playerId,  
                pontos: -10           
            });
        
        console.log('Status:', response.statusCode);
        console.log('Body:', response.body);
        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('id');
        expect(response.body.msg).toBe("Partida registrada com sucesso");
    });

    it('deve retornar 400 se faltar campos obrigatórios', async () => {
        const response = await request(app)
            .post('/partidas')
            .send({
                jogo_id: jogoId,
                pontos: 100
            });
        
        expect(response.statusCode).toBe(400);
        expect(response.body.msg).toBe("jogo_id, player_id e pontos são obrigatórios");
    });

    it('deve aceitar pontos positivos (vitória)', async () => {
        const response = await request(app)
            .post('/partidas')
            .send({
                jogo_id: jogoId,     
                player_id: playerId,  
                pontos: 100           
            });
        
        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('id');
    });

    it('deve aceitar pontos zero (empate)', async () => {
        const response = await request(app)
            .post('/partidas')
            .send({
                jogo_id: jogoId,     
                player_id: playerId,  
                pontos: 0           
            });
        
        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('id');
    });
});