// graphql/index.js
import { typeDefs as composerTypeDefs } from "./composer/typeDefs.js";
import { resolvers as composerResolvers } from "./composer/resolvers.js";
import { typeDefs as workTypeDefs } from "./work/typeDefs.js";
import { resolvers as workResolvers } from "./work/resolvers.js";

export const typeDefs = [composerTypeDefs, workTypeDefs];
export const resolvers = [composerResolvers, workResolvers];


