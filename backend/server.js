import express from "express";

// 1. Prepare the application/Подготавливаем приложение 
// this created server object
const app = express()
const luckyNumber = Math.round(Math.random() * 20)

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
 
  res.send(`luckyNumber: ${luckyNumber}`)
})

// Third endpoint - "GET /*splat" -- star, asterisk, wildcard
/**
 * Add `/*splat` at the very bottom so that it doesn't break other endpoints.
 * Прописываем /*splat в самом низу, чтобы он не сломал другие enpoints
 */
app.get("/*splat", (req, res) => {
  res.send("404: Resource not found")
})


// 3. Start application/Запуск приложения
app.listen(3000, () => {
  console.log("Listening to http://localhost:3000")
})