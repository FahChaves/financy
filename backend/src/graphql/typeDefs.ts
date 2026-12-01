export const typeDefs = `#graphql
  enum TransactionType {
    INCOME
    EXPENSE
  }

  type User {
    id: ID!
    name: String!
    email: String!
    createdAt: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Category {
    id: ID!
    name: String!
    description: String
    "Chave do ícone (ex.: utensils, car, house)"
    icon: String!
    "Chave da cor (green, blue, purple, pink, red, orange, yellow)"
    color: String!
    transactions: [Transaction!]!
  }

  type Transaction {
    id: ID!
    description: String!
    amount: Float!
    type: TransactionType!
    date: String!
    category: Category
  }

  input RegisterInput {
    name: String!
    email: String!
    password: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input CategoryInput {
    name: String!
    description: String
    icon: String
    color: String
  }

  input UpdateProfileInput {
    name: String!
  }

  input TransactionInput {
    description: String!
    amount: Float!
    type: TransactionType!
    date: String
    categoryId: ID
  }

  input TransactionUpdateInput {
    description: String
    amount: Float
    type: TransactionType
    date: String
    categoryId: ID
  }

  input TransactionFilter {
    type: TransactionType
    categoryId: ID
  }

  type Query {
    me: User!
    categories: [Category!]!
    transactions(filter: TransactionFilter): [Transaction!]!
  }

  type Mutation {
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    updateProfile(input: UpdateProfileInput!): User!

    createCategory(input: CategoryInput!): Category!
    updateCategory(id: ID!, input: CategoryInput!): Category!
    deleteCategory(id: ID!): Boolean!

    createTransaction(input: TransactionInput!): Transaction!
    updateTransaction(id: ID!, input: TransactionUpdateInput!): Transaction!
    deleteTransaction(id: ID!): Boolean!
  }
`;
