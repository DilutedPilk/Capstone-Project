import 'dotenv/config';
import express from "express";
import cors from "cors";
import connectDB from './config/db.js';
import users from './routes/auth.js'
import characters from './routes/chara.js'

const PORT = 3000;
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json())

app.get("/", (req, res) =>{
    res.send("Hello World!");
});

app.use('/api/users', users)
app.use('/api/characters', characters)

connectDB();

app.listen(PORT, () =>{
    console.log("Listening to server on port " + PORT);
})