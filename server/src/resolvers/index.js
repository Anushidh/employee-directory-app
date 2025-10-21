import { ObjectId } from "mongodb";
import { getDb } from "../db/connection.js";

export const resolvers = {
  Query: {
    getAllEmployees: async () => {
      const db = getDb();
      const employees = await db
        .collection("employees")
        .find({}, { projection: { name: 1, position: 1 } })
        .toArray();
        // console.log(employees)
      return employees.map((emp) => ({
        id: emp._id.toString(),
        name: emp.name,
        position: emp.position,
      }));
    },

    getEmployeeDetails: async (_, { id }) => {
      const db = getDb();
      if (!ObjectId.isValid(id)) throw new Error("Invalid Employee ID");
      const employee = await db
        .collection("employees")
        .findOne({ _id: new ObjectId(id) });
        console.log(employee)
      if (!employee) throw new Error("Employee not found");
      return { id: employee._id, ...employee };
    },

    getEmployeesByDepartment: async (_, { department }) => {
      const db = getDb();
      const employees = await db
        .collection("employees")
        .find({ department })
        .toArray();
      return employees.map((emp) => ({
        id: emp._id,
        ...emp,
      }));
    },
  },

  Mutation: {
    addEmployee: async (_, { name, position, department, salary }) => {
      const db = getDb();
      const newEmployee = { name, position, department, salary };
      const result = await db.collection("employees").insertOne(newEmployee);
      return { id: result.insertedId, ...newEmployee };
    },
  },
};
