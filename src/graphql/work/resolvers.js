import mongoose from "mongoose";
import WorkModel from "../../models/Work.js";
import ComposerModel from "../../models/Composer.js";

export const resolvers = {
	Query: {
		works: async (_p, args) => {
			const composers = WorkModel.find({});
			return composers;
		},
		work: async (_p, { id }) => {
			const composer = WorkModel.findById(id);
			return composer;
		},
	},
	Work: {
		composer: async (doc) => {
			return ComposerModel.findById(doc.composerId);
		},
	},
};

// GET /works
/*
[
{
composerId:jeg09s409soiejg
}
]

GET /composers/jeg09s409soiejg

*/
