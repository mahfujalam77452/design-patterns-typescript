import { DatabaseConnection } from "./DatabaseConnection.js";

// First request
const connection1 = DatabaseConnection.getInstance();

// Second request
const connection2 = DatabaseConnection.getInstance();

// Third request
const connection3 = DatabaseConnection.getInstance();

connection1.connect();

console.log("------------------------");

console.log("Connection 1 === Connection 2:", connection1 === connection2);
console.log("Connection 2 === Connection 3:", connection2 === connection3);
console.log("Connection 1 === Connection 3:", connection1 === connection3);