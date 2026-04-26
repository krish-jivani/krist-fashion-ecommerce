import dotenv from "dotenv";
import { connectDB } from "./config/database.js";
import User from "./models/User.js";
import readline from "readline";

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query) =>
  new Promise((resolve) => rl.question(query, resolve));

async function createAdmin() {
  try {
    await connectDB();
    console.log("\n🔧 Admin User Creation Tool\n");

    const email = await question("Enter admin email: ");

    // Check if user exists
    const existingUser = await User.findOne({ email }).select("+password");

    if (existingUser) {
      // Update existing user to admin
      existingUser.role = "admin";
      await existingUser.save();
      console.log(`\n✅ User ${email} has been promoted to admin!\n`);
    } else {
      // Create new admin user
      const name = await question("Enter admin name: ");
      const password = await question("Enter admin password: ");

      const newAdmin = await User.create({
        name,
        email,
        password,
        role: "admin",
      });

      console.log(`\n✅ Admin user created successfully!`);
      console.log(`Name: ${newAdmin.name}`);
      console.log(`Email: ${newAdmin.email}`);
      console.log(`Role: ${newAdmin.role}\n`);
    }

    rl.close();
    process.exit(0);
  } catch (error) {
    console.error("\n❌ Error:", error.message);
    rl.close();
    process.exit(1);
  }
}

createAdmin();
