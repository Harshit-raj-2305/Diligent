import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";

let mongod: MongoMemoryServer | null = null;

export async function connectTestDb() {
	mongod = await MongoMemoryServer.create();
	const uri = mongod.getUri();
	await mongoose.connect(uri);
}

export async function clearTestDb() {
	if (!mongoose.connection.db) return;
	const collections = mongoose.connection.collections;
	for (const key of Object.keys(collections)) {
		await collections[key].deleteMany({});
	}
}

export async function disconnectTestDb() {
	await mongoose.connection.dropDatabase();
	await mongoose.connection.close();
	if (mongod) {
		await mongod.stop();
		mongod = null;
	}
}


