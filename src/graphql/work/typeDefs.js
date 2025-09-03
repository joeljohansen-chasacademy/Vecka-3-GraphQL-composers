export const typeDefs = /* GraphQL */ `
	type Work {
		id: ID!
		title: String!
		year: Int
		type: String
		composerId: ID!
		durationMin: Int
		instrumentation: String
		notes: String
		composer: Composer!
	}

	type Query {
		works(name: String): [Work!]!
		work(id: ID!): Work
	}
`;

/*
Övning:

Lägg till ett sätt att lägga till nya verk (Mutation) som behöver en input CreateWorkInput

Lägg till ett sätt att uppdatera ett work.
input UpdateWorkInput
updateWork(id:ID!, input: UpdateWorkInput!)

Lägg till att ta bort ett work.



*/
