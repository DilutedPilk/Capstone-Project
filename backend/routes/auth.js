import express from 'express';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import users from '../schemas/users.js';
import { createUsers, getAllUsers, logInUser } from '../controllers/users.js';

const router = express.Router();

router
    .route('/')
    .get(getAllUsers)

router 
    .route('/signup')
    .post(createUsers)

router 
    .route('/login')
    .post(logInUser)

export default router;