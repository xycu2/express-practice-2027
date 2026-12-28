import express from "express";

// 1. Prepare the application/Подготавливаем приложение
// this created server object
const app = express();
const luckyNumber = Math.round(Math.random() * 20);

// 2. Add endpoints/Добавляем эндпоинты
// The order of endpoint matters/Порядок enpoints имеет значение
// First endpoint - "GET /"
app.get("/", async (req, res) => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1",
    );
    const json = await response.json();

    res.send(json);
  } catch (error) {
    res.status(500).send("Ошибка: не удалось получить данные с сервера");
  }
});

// Second endpoint - "GET /chush"
app.get("/chush", (req, res) => {
  console.log("GET /chush");

  res.send(`<h1>luckyNumber: ${luckyNumber}</h1>`);
});

// Third endpoint "GET /pet"
app.get("/pet", (req, res) => {
  const pet = {
    name: "Tuzik",
    age: "???",
  };
  console.log(pet);
  res.send(pet);
});

// Fallback endpoint - "GET /*splat"
/**
 * Add `/*splat` at the very bottom so that it doesn't break other endpoints.
 * Прописываем /*splat в самом низу, чтобы он не сломал другие enpoints
 */
app.get("/*splat", (req, res) => {
  res.send("404: Resource not found");
  // res.status(404).send("404: Resource not found");
});

// 3. Start application/Запуск приложения
app.listen(3000, () => {
  console.log("Listening to http://localhost:3000");
});
