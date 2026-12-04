import db from "./connection.js";

const result = await db.soups.insertOne({ name: "Tomato", difficulty: 3 });

console.log(result);
