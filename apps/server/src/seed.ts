import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { Category, Product, User } from "./models";

async function run() {
	const mongo = process.env.MONGO_URI || "mongodb://localhost:27017/diligent";
	await mongoose.connect(mongo);
	console.log("Connected to Mongo");

	await Promise.all([Category.deleteMany({}), Product.deleteMany({}), User.deleteMany({ email: /@example\.com$/ })]);

	const categories = await Category.insertMany([
		{ name: "Chairs", slug: "chairs" },
		{ name: "Tables", slug: "tables" },
		{ name: "Lighting", slug: "lighting" }
	]);

	const [chairs, tables, lighting] = categories;
	const products = await Product.insertMany([
		{
			title: "Modern Chair",
			description: "Ergonomic and stylish modern chair.",
			price: 129.99,
			images: ["https://picsum.photos/seed/chair/600/400"],
			category: chairs._id,
			stock: 50,
			rating: 4.5
		},
		{
			title: "Wooden Table",
			description: "Solid oak dining table.",
			price: 399.0,
			images: ["https://picsum.photos/seed/table/600/400"],
			category: tables._id,
			stock: 20,
			rating: 4.2
		},
		{
			title: "Desk Lamp",
			description: "Adjustable LED desk lamp.",
			price: 49.99,
			images: ["https://picsum.photos/seed/lamp/600/400"],
			category: lighting._id,
			stock: 100,
			rating: 4.7
		}
	]);

	const adminPassword = await bcrypt.hash("Admin123!", 10);
	const admin = await User.create({
		name: "Admin",
		email: "admin@example.com",
		passwordHash: adminPassword,
		role: "admin"
	});

	console.log(`Seeded ${categories.length} categories, ${products.length} products, admin user ${admin.email}`);
	await mongoose.disconnect();
}

run().catch((e) => {
	console.error(e);
	process.exit(1);
});


