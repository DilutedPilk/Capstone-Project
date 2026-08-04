import 'dotenv/config';
import express from "express";
import connectDB from './config/db.js';
import users from './routes/auth.js'


const PORT = 3000;
const app = express();

app.use(express.json())

app.get("/", (req, res) =>{
    res.send("Hello World!");
});

app.use('/users', users)

connectDB();

app.listen(PORT, () =>{
    console.log("Listening to server on port " + PORT);
})