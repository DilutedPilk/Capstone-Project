import 'dotenv/config';
import express from "express";
import connectDB from './config/db.js';

const PORT = 3000;
const app = express();

app.get("/", (req, res) =>{
    res.send("Hello World!");
});

connectDB();

app.listen(PORT, () =>{
    console.log("Listening to server on port " + PORT);
})