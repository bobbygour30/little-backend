import mongoose from "mongoose";
import dotenv from "dotenv";
import Admin from "./models/Admin.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

await Admin.create({
  email: "admin.littlecanvas@gmail.com",
  password: "Littleadmin01",
});

console.log("Admin created");
process.exit();
