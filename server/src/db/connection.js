import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);
let db;

export const connectDB = async () => {
  try {
    await client.connect();
    db = client.db("employee_directory");
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
    process.exit(1);
  }
};

export const getDb = () => {
  if (!db) throw new Error("Database not connected!");
  return db;
};
