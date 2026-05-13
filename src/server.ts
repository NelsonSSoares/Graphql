import "reflect-metadata";

import path from "node:path";
import { fileURLToPath } from "node:url";

import { ApolloServer } from "apollo-server";
import { buildSchema } from "type-graphql";

import { AppointmentsResolver } from "./resolvers/appointments-resolver.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function bootstrap() {
  const schema = await buildSchema({
    resolvers: [AppointmentsResolver],

    emitSchemaFile: path.resolve(__dirname, "schemas/schema.gql"),
  });

  const server = new ApolloServer({
    schema,
  });

  const { url } = await server.listen({ port: 4000 });

  console.log(`🚀 Server running at ${url}`);
}

bootstrap();