// Import the packages we need
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express4";
import { typeDefs, resolvers } from "./graphql/index.js";
const server = new ApolloServer({ typeDefs, resolvers });
await server.start();

// Configure dotenv
dotenv.config();

// Create Express app
const app = express();

// Middleware to parse JSON requests
app.use(express.json());
//app.use(cors());

app.use(
	"/graphql",
	expressMiddleware(server, {
		context: async ({ req }) => ({ user: req.user || null }),
	})
);

// Connect to MongoDB
const connectDB = async () => {
	try {
		if (!process.env.MONGODB_URI) {
			throw new Error("MONGODB_URI environment variable is not defined");
		}

		await mongoose.connect(process.env.MONGODB_URI, {
			dbName: "composersDatabase",
		});
		console.log("Connected to MongoDB");
	} catch (err) {
		console.log("Error connecting to MongoDB:", err);
		process.exit(1);
	}
};

// Start the application
const startServer = async () => {
	await connectDB();

	const PORT = parseInt(process.env.PORT || "3000", 10);
	app.listen(PORT, () => {
		console.log(`Server running on http://localhost:${PORT}`);
		console.log(`API Documentation available at http://localhost:${PORT}/`);
	});
};

startServer();
