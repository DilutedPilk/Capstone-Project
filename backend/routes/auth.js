import express from 'express';
import mongoose from 'mongoose';
import db from '../db/conn.js';
import users from '../schema/users.js';
import { createUsers, getAllUsers } from '../controllers/users.js';

const router = express.Router();

router
    .route('/')
    .get(getAllUsers)

router 
    .route('/signup')
    .post

export default router;