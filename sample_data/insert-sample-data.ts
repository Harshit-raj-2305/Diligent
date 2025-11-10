// TypeScript script to insert sample data into MongoDB
// Usage: tsx insert-sample-data.ts

import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { readFileSync } from "fs";
import mongoose from "mongoose";

// For ES modules compatibility
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables from server .env
dotenv.config({ path: join(__dirname, "../apps/server/.env") });

// Import models
import { Category, Product } from "../apps/server/src/models/index.js";

const categoriesData = JSON.parse(
  readFileSync(join(__dirname, "categories.json"), "utf8")
);

const productsData = JSON.parse(
  readFileSync(join(__dirname, "products.json"), "utf8")
);

async function insertSampleData() {
  try {
    const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/diligent";
    
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log("Clearing existing categories and products...");
    await Category.deleteMany({});
    await Product.deleteMany({});

    // Insert categories
    console.log("Inserting categories...");
    const categories = await Category.insertMany(categoriesData);
    console.log(`Inserted ${categories.length} categories`);

    // Create category map
    const categoryMap: Record<string, mongoose.Types.ObjectId> = {};
    categories.forEach((cat) => {
      categoryMap[cat.slug] = cat._id;
    });

    // Replace category placeholders with actual ObjectIds
    const productsWithCategories = productsData.map((product: any) => {
      // Extract category slug from placeholder (e.g., "CATEGORY_ID_CHAIRS" -> "chairs")
      const categorySlug = (product.category as string).replace("CATEGORY_ID_", "").toLowerCase();
      const categoryId = categoryMap[categorySlug];
      
      if (!categoryId) {
        throw new Error(`Category not found for: ${product.category} (slug: ${categorySlug})`);
      }
      
      return {
        ...product,
        category: categoryId,
      };
    });

    // Insert products
    console.log("Inserting products...");
    const products = await Product.insertMany(productsWithCategories);
    console.log(`Inserted ${products.length} products`);

    // Summary
    console.log("\n=== Insertion Summary ===");
    console.log(`Categories: ${categories.length}`);
    categories.forEach((cat) => {
      console.log(`  - ${cat.name} (${cat.slug})`);
    });
    console.log(`\nProducts: ${products.length}`);
    
    // Count products by category
    const productsByCategory: Record<string, number> = {};
    products.forEach((product) => {
      const category = categories.find((c) => c._id.toString() === product.category.toString());
      if (category) {
        productsByCategory[category.name] = (productsByCategory[category.name] || 0) + 1;
      }
    });
    
    console.log("\nProducts by category:");
    Object.entries(productsByCategory).forEach(([category, count]) => {
      console.log(`  - ${category}: ${count}`);
    });
    
    console.log("\n✅ Sample data inserted successfully!");

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("❌ Error inserting sample data:", error);
    process.exit(1);
  }
}

insertSampleData();

