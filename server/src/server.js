import dotenv from "dotenv";
import { createApp } from "./app.js";
import { mysqlStudentRepository } from "./repositories/studentRepository.js";
import { createMemoryStudentRepository } from "./repositories/memoryStudentRepository.js";

dotenv.config();

const PORT = Number(process.env.PORT || 5000);
const storageMode = (process.env.STORAGE_MODE || "mysql").toLowerCase();
const repository =
  storageMode === "memory" ? createMemoryStudentRepository(true) : mysqlStudentRepository;

const app = createApp(repository);

app.listen(PORT, () => {
  console.log(`Full Stack Student Management Server running on http://localhost:${PORT}`);
  console.log(`Storage mode: ${storageMode}`);
});
