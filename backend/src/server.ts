import 'dotenv/config';
import { ApolloServer } from '@apollo/server';
import fastifyApollo, { fastifyApolloDrainPlugin } from '@as-integrations/fastify';
import cors from '@fastify/cors';
import Fastify from 'fastify';
import { env } from './config/env';
import type { Context } from './graphql/context';
import { formatError } from './graphql/format-error';
import { resolvers } from './graphql/resolvers';
import { typeDefs } from './graphql/typeDefs';
import { getUserIdFromAuthHeader } from './lib/auth';
import { prisma } from './lib/prisma';

async function main() {
  const app = Fastify();

  const server = new ApolloServer<Context>({
    typeDefs,
    resolvers,
    formatError,
    plugins: [fastifyApolloDrainPlugin(app)],
  });
  await server.start();

  await app.register(cors);

  app.get('/health', async () => ({ status: 'ok' }));

  // Registra GET/POST em /graphql
  await app.register(fastifyApollo(server), {
    context: async (request) => ({
      userId: getUserIdFromAuthHeader(request.headers.authorization),
    }),
  });

  await app.listen({ port: env.PORT, host: '0.0.0.0' });
  console.log(`🚀 GraphQL disponível em http://localhost:${env.PORT}/graphql`);

  const shutdown = async () => {
    await app.close(); // o drain plugin também encerra o ApolloServer
    await prisma.$disconnect();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((error) => {
  console.error('Erro ao iniciar o servidor:', error);
  process.exit(1);
});
