import express from "express";

// this created server object
const app = express()

app.listen(3000, () => {
  console.log("Listening to http://localhost:3000")
})