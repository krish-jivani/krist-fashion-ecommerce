import dotenv from "dotenv";
import { connectDB } from "./config/database.js";
import Product from "./models/Product.js";
import productsData from "./data/productsData.js";
dotenv.config();

const seedDatabase = async () => {
  try {
    console.log("🌱 Starting database seeding with v2 products...");

    // Connect to database
    await connectDB();

    // Clear existing products
    console.log("🗑️  Clearing existing products...");
    await Product.deleteMany({});
    console.log("✅ Existing products cleared");

    // Insert new products
    console.log("📦 Inserting new products...");
    const insertedProducts = await Product.insertMany(productsData);
    console.log(`✅ Successfully inserted ${insertedProducts.length} products`);

    // Display summary
    console.log("\n📊 Database Seeding Summary:");
    console.log(`   Total Products: ${insertedProducts.length}`);

    const categories = {};
    const subcategories = {};

    insertedProducts.forEach((product) => {
      const cat = product.category;
      const subcat = product.subcategory;
      const subsubcat = product.subSubcategory;

      categories[cat] = (categories[cat] || 0) + 1;
      subcategories[`${cat}/${subcat}/${subsubcat}`] =
        (subcategories[`${cat}/${subcat}/${subsubcat}`] || 0) + 1;
    });

    console.log("\n📂 Products by Category:");
    Object.entries(categories).forEach(([category, count]) => {
      console.log(`   ${category}: ${count} products`);
    });

    console.log("\n📂 Products by Subcategory:");
    Object.entries(subcategories).forEach(([subcat, count]) => {
      console.log(`   ${subcat}: ${count} product(s)`);
    });

    console.log("\n✅ Database seeding completed successfully!");
    console.log("\n📸 Next Steps:");
    console.log("   1. Download images: npm run download:images");
    console.log("   2. Update admin panel to support nested categories");
    console.log("   3. Update frontend filters\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

// Run seeding
seedDatabase();
