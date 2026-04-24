import request from 'supertest';
import app from '../app.js';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

describe('Testes da API de Players', () => {
    let playerId;
    let nickTeste;

    test('POST /player deve criar um novo player', async () => {
        nickTeste = `player_${Date.now()}`;
       
        const novoPlayer = {
            nick: nickTeste,
            plataforma: "PC"
        };

        const response = await request(app)
            .post('/player')
            .send(novoPlayer);

        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('id');
       
        playerId = response.body.id;
    });

    test('PUT /player/:id deve atualizar um player existente', async () => {
        const dadosAtualizados = {
            nick: `${nickTeste}_atualizado`,
            plataforma: "XBOX"
        };

        const response = await request(app)
            .put(`/player/${playerId}`)
            .send(dadosAtualizados);

        expect(response.statusCode).toBe(200);
        expect(response.body.msg).toBe("Player atualizado");
    });

    test('GET /player/:id deve buscar um player por ID', async () => {
        const response = await request(app).get(`/player/${playerId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('id', playerId);
        expect(response.body).toHaveProperty('nick');
        expect(response.body).toHaveProperty('plataforma');
    });

    test('DELETE /player/:id deve remover o player', async () => {
        const response = await request(app).delete(`/player/${playerId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.msg).toBe("Player removido com sucesso");
    });

    test('DELETE /player/:id deve retornar 404 para ID inexistente', async () => {
        const response = await request(app).delete('/player/999999');
        expect(response.statusCode).toBe(404);
    });
});