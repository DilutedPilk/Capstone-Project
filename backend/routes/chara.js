import express from 'express';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import chara from '../schemas/characters.js';

const router = express.Router()

router
    .route('/')
    .get((req, res) => res.send("hi, for now"))

export default router;