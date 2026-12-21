import express from "express";

// this created server object
const app = express()

// First endpoint - "GET /"
app.get("/", (req, res) => {
  res.send("Hello World!")
})

app.listen(3000, () => {
  console.log("Listening to http://localhost:3000")
})