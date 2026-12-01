import { authResolvers } from './auth/auth.resolver';
import { categoriesResolvers } from './categories/categories.resolver';
import { transactionsResolvers } from './transactions/transactions.resolver';

// Junta os resolvers de cada domínio no mapa que o ApolloServer espera
export const resolvers = {
  Query: {
    ...authResolvers.Query,
    ...categoriesResolvers.Query,
    ...transactionsResolvers.Query,
  },
  Mutation: {
    ...authResolvers.Mutation,
    ...categoriesResolvers.Mutation,
    ...transactionsResolvers.Mutation,
  },
  User: authResolvers.User,
  Category: categoriesResolvers.Category,
  Transaction: transactionsResolvers.Transaction,
};
