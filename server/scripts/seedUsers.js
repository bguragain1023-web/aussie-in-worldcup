import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { connectDB } from "../config/db.js";
import User from "../models/user.js";

const users = [
  {
    email: "admin@worldcup.com",
    password: process.env.ADMIN_PASSWORD,
    role: "admin",
  },
  {
    email: "demo@worldcup.com",
    password: "demo123",
    role: "demo",
  },
];

const seedUsers = async () => {
  if (!process.env.ADMIN_PASSWORD) {
    console.error("ADMIN_PASSWORD is missing in .env - nothing was seeded");
    process.exit(1);
  }

  await connectDB();

  for (const { email, password, role } of users) {
    const passwordHash = await bcrypt.hash(password, 12);

    await User.findOneAndUpdate(
      { email },
      { email, passwordHash, role },
      { upsert: true, runValidators: true },
    );

    console.log(`Seeded ${role}: ${email}`);
  }

  await mongoose.disconnect();
};

seedUsers().catch(async (error) => {
  console.error("Seeding failed:", error.message);
  await mongoose.disconnect();
  process.exit(1);
});
