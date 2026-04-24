import swaggerJsdoc from "swagger-jsdoc";

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Top Player API",
      version: "1.0.0",
      description: "API completa para gerenciamento de jogadores, partidas e ranking",
    },

    servers: [
      {
        url: process.env.BASE_URL || "http://localhost:3000",
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },

      schemas: {
        Usuario: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            nome: { type: "string", example: "Rhuan" },
            email: { type: "string", example: "rhuan@email.com" },
            perfil: { type: "string", example: "admin" },
          },
        },

        Player: {
          type: "object",
          properties: {
            id: { type: "integer" },
            nome: { type: "string" },
            pontuacao: { type: "number" },
          },
        },

        Jogo: {
          type: "object",
          properties: {
            id: { type: "integer" },
            nome: { type: "string" },
          },
        },

        Partida: {
          type: "object",
          properties: {
            id: { type: "integer" },
            player_id: { type: "integer" },
            jogo_id: { type: "integer" },
            resultado: { type: "string" },
          },
        },

        Ranking: {
          type: "object",
          properties: {
            player: { type: "string" },
            pontuacao: { type: "number" },
          },
        },
      },
    },

    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  apis: ["./src/routes/*.js"], // onde estão os comentários @swagger
});