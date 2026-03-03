const fastify = require("fastify")();

fastify.post("/error", async (_request, reply) => {
  return reply.code(401).send({ status: 401 });
});

fastify.listen({ port: 3001 });
