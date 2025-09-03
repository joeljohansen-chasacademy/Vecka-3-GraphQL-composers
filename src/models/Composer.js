// Import mongoose
import mongoose, { Schema } from "mongoose";

// Create a schema - this defines the structure of our composer documents
const composerSchema = new Schema(
	{
		name: { type: String, required: true, trim: true, unique: true },
		born: { type: Number, required: true },
		death: { type: Number }, // valfri
		era: { type: String, required: true, trim: true },
		bio: { type: String, required: true },
		notableWorks: { type: [String], default: [] },
	},
	{
		collection: "composers",
	}
);

// Create a model from the schema
const Composer = mongoose.model("Composer", composerSchema);

// Export the model so we can use it in other files
export default Composer;


