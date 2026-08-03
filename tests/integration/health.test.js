const request = require("supertest");
const app = require("../../src/app");

/**
 * Teste de integração de exemplo, validando que a aplicação Express
 * responde corretamente sem depender de um banco real.
 *
 * Para testes que dependem do banco (ex.: fluxo completo de
 * registro/login), use um banco de teste dedicado (ver
 * src/config/sequelize-cli.js → ambiente "test") e rode as
 * migrations antes da suíte, por exemplo em um `globalSetup` do Jest.
 */
describe("GET /api/v1/health", () => {
  it("retorna status ok no envelope padrão de sucesso", async () => {
    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      data: { status: "ok" },
    });
  });
});

describe("Rota inexistente", () => {
  it("retorna 404 no envelope padrão de erro", async () => {
    const response = await request(app).get("/api/v1/rota-que-nao-existe");

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.error.code).toBe("NOT_FOUND");
  });
});
