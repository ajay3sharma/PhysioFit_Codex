const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const User = require("../models/User");

dotenv.config();

async function seedPhysioAdmin() {
  const email = process.env.SEED_PHYSIO_EMAIL;
  const password = process.env.SEED_PHYSIO_PASSWORD;
  const name = process.env.SEED_PHYSIO_NAME || "Physio Admin";

  if (!email || !password) {
    throw new Error("SEED_PHYSIO_EMAIL and SEED_PHYSIO_PASSWORD are required in .env");
  }

  if (password.length < 8) {
    throw new Error("SEED_PHYSIO_PASSWORD must be at least 8 characters");
  }

  await connectDB();

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    console.log("Seed user already exists. Updating roles to PHYSIO + ADMIN.");
    existing.roles = ["PHYSIO", "ADMIN"];
    await existing.save();
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await User.create({
    name,
    email,
    passwordHash,
    roles: ["PHYSIO", "ADMIN"]
  });

  console.log("Seeded PHYSIO+ADMIN user successfully.");
  process.exit(0);
}

seedPhysioAdmin().catch((error) => {
  console.error(error.message);
  process.exit(1);
});