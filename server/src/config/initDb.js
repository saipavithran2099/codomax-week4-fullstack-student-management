import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function initDatabase() {
  const schemaPath = path.resolve(__dirname, "../../sql/schema.sql");
  const sql = await fs.readFile(schemaPath, "utf8");

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    multipleStatements: true,
  });

  try {
    await connection.query(sql);
    console.log("Database and students table initialized successfully.");
  } finally {
    await connection.end();
  }
}

initDatabase().catch((error) => {
  console.error("Failed to initialize database:", error.message);
  process.exit(1);
});
