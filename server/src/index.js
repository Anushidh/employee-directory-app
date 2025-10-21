import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema/typeDefs.js";
import { resolvers } from "./resolvers/index.js";
import { connectDB } from "./db/connection.js";

const startServer = async () => {
  console.clear()
  await connectDB();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
    cors: {
      origin: "http://localhost:3000", // Next.js frontend
      credentials: true, // allow cookies/auth headers
    },
  });

  console.log(`🚀 Server ready at: ${url}`);
};

startServer();
