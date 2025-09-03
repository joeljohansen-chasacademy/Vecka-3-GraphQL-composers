import ComposerModel from "../../models/Composer.js";

export const resolvers = {
	Query: {
		composers: async (_p, args) => {
			const { name, born } = args;
			let filter = {};
			if (name) filter.name = new RegExp(name, "i");
			if (born) filter.born = parseInt(born);
			const composers = ComposerModel.find(filter);
			return composers;
		},
		composer: async (_p, { id }) => {
			const composer = ComposerModel.findById(id);
			return composer;
		},
	},
	Mutation: {
		// POST /composers/ req.body === args
		createComposer: async (_p, args) => {
			const createdComposer = ComposerModel.create(args.input);
			return createdComposer;
		},
	},
};
