import { connectDB, getDb } from "../db/connection.js";

const seedData = async () => {
  await connectDB();
  const db = getDb();

  const departments = [
    { name: "Engineering", floor: 3 },
    { name: "HR", floor: 1 },
    { name: "Marketing", floor: 2 },
  ];

  const employees = [
    { name: "Alice", position: "Software Engineer", department: "Engineering", salary: 85000 },
    { name: "Bob", position: "HR Manager", department: "HR", salary: 70000 },
    { name: "Charlie", position: "Marketing Lead", department: "Marketing", salary: 78000 },
    { name: "David", position: "Backend Developer", department: "Engineering", salary: 90000 },
    { name: "Eve", position: "Recruiter", department: "HR", salary: 65000 },
  ];

  await db.collection("departments").deleteMany({});
  await db.collection("employees").deleteMany({});
  await db.collection("departments").insertMany(departments);
  await db.collection("employees").insertMany(employees);

  console.log("✅ Database seeded successfully!");
  process.exit(0);
};

seedData();
