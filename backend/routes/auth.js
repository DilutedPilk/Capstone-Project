import express from 'express';
import mongoose from 'mongoose';
import db from '../db/conn.js';
import users from '../schema/users.js';
import { createUsers, getUsers, getUsersByID, getUsersByUsername } from '../controllers/users.js';

const router = express.Router();

router
    .route('/')
    .get(getUsers)
    .post(createUsers)

export default router;