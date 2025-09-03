// models/Work.js
import mongoose, { Schema } from "mongoose";

const workSchema = new Schema(
	{
		title: { type: String, required: true, trim: true },
		year: { type: Number },
		type: { type: String, trim: true },
		composerId: {
			type: Schema.Types.ObjectId,
			ref: "Composer",
			required: true,
		},
		durationMin: { type: Number },
		instrumentation: { type: String },
		notes: { type: String },
	},
	{ timestamps: true, collection: "works" }
);

const Work = mongoose.model("Work", workSchema);
export default Work;


