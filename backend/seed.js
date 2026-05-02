import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
dotenv.config();

await mongoose.connect(process.env.MONGO_URI);
await User.deleteOne({ email: "hr@gmail.com" });
await User.create({ name: "HR Manager", email: "hr@gmail.com", password: "Hr1234", role: "hr" });
process.exit(0);
