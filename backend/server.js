import express from "express";

// 1. Prepare the application/Подготавливаем приложение 
// this created server object
const app = express()

// 2. Add endpoints/Добавляем эндпоинты
// The order of endpoint matters/Порядок enpoints имеет значение
// First endpoint - "GET /"
app.get("/", (req, res) => {
  console.log("GET /")
  res.send("Hello World!")
})

// Second endpoint - "GET /chush"
app.get("/chush", (req, res) => {
  console.log("GET /chush")
  res.send("Welcome to /chush")
})



// 3. Start application/Запуск приложения
app.listen(3000, () => {
  console.log("Listening to http://localhost:3000")
})