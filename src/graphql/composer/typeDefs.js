export const typeDefs = /* GraphQL */ `
	type Composer {
		id: ID!
		name: String!
		born: Int!
		death: Int
		era: String!
		bio: String!
		notableWorks: [String]
	}

	type Query {
		composers(name: String, born: Int): [Composer!]!
		composer(id: ID!): Composer
	}

	input CreateComposerInput {
		name: String!
		born: Int!
		death: Int
		era: String!
		bio: String!
		notableWorks: [String]
	}

	type Mutation {
		createComposer(input: CreateComposerInput!): Composer!
	}
`;

/*
Övning:

Lägg till filtrering så att man kan använda args för att filtera på kompositörer

Lägg till ett sätt att uppdatera en composer.
input UpdateComposerInput
updateComposer(id:ID!, input: UpdateComposerInput!)

Lägg till att ta bort en composer.
deleteComposer(id:ID!): Boolean!

*/
