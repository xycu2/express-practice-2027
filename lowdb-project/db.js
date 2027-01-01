import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";

// Даем указанию адаптеру с какими файлами работать
const adapter = new JSONFile("db.json");
const db = new Low(adapter, {});

// Читаем данные (по умолчанию пустой объект)
await db.read();

console.log("Data:", db.data);

export default db;
