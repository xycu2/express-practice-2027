import express from "express";
import axios from "axios";

// 1. Prepare the application/Подготавливаем приложение
// this created server object
const app = express();
const luckyNumber = Math.round(Math.random() * 20);

// 2. Add endpoints/Добавляем эндпоинты
// The order of endpoint matters/Порядок enpoints имеет значение
// First endpoint - "GET /"
app.get("/", (req, res) => {
  axios({
    method: "get",
    url: "https://google.com/fsdfsd.png",
  })
    .then(function (response) {
      res.send("Hello RESPONSE!");
    })
    .catch(function (error) {
      console.log("ERROR", error);
      res.send("ERROR");
    });
});

// FileSystem / fs
import { readFile } from "node:fs/promises";

// Second endpoint - "GET /chush"
app.get("/chush", (req, res) => {
  readFile("test.txt", "utf-8").then((stuff) => res.send({ data: stuff }));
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
