import { response } from "express"; 
import request from "supertest";
import app from "../app.js";

describe("Teste da API express", () => {
    test("GET / deve retornar status da API", async () => { 
        const response = await request(app).get("/");  
        expect(response.statusCode).toBe(200);
        // ...
    });
});