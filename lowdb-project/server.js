import express from "express";
import db from "./db.js";

// 1. Iniziliation application
const app = express();

// 2. Add first endpoint
app.get("/", (req, res) => res.send("Root get"));
// here lowdb

// 3. Start Application
app.listen(8080, () => console.log("Up at http://localhost:8080"));
