import request from "supertest";
import app from "../app.js";

describe("Testes da API de Jogos", () => {
    let jogoId;
    let nomeTeste;

    test("POST /jogo deve criar um novo jogo", async () => {
        nomeTeste = `jogo_${Date.now()}`;
        const novoJogo = { nome: nomeTeste, genero: "Aventura" };

        const response = await request(app).post("/jogos").send(novoJogo);

        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty("id");
        expect(response.body.msg).toBe("Jogo criado com sucesso");

        jogoId = response.body.id;
    });

    test("PUT /jogo/:id deve atualizar um jogo existente", async () => {
        const response = await request(app)
            .put(`/jogos/${jogoId}`)
            .send({ nome: `${nomeTeste}_atualizado`, genero: "RPG" });

        expect(response.statusCode).toBe(200);
        expect(response.body.msg).toBe("Jogo atualizado com sucesso");
    });

    test("GET /jogo/:id deve buscar um jogo por ID", async () => {
        const response = await request(app).get(`/jogos/${jogoId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty("id", jogoId);
        expect(response.body).toHaveProperty("nome");
        expect(response.body).toHaveProperty("genero");
    });

    test("DELETE /jogo/:id deve remover o jogo", async () => {
        const response = await request(app).delete(`/jogos/${jogoId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.msg).toBe("Jogo excluído com sucesso");
    });

    test("DELETE /jogo/:id deve retornar 404 para ID inexistente", async () => {
        const response = await request(app).delete("/jogos/999999");
        expect(response.statusCode).toBe(404);
        expect(response.body.msg).toBe("Jogo não encontrado");
    });

    test("POST /jogo deve retornar 400 se faltar campos obrigatórios", async () => {
        const response = await request(app).post("/jogos").send({ nome: "SemGenero" });

        expect(response.statusCode).toBe(400);
        expect(response.body.msg).toBe("nome e gênero são obrigatórios");
    });
});