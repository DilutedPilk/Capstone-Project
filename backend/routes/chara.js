import express from 'express';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import chara from '../schemas/Characters.js';
import { createChara, getAllCharas, patchChara, getCharaByID, deleteChara,} from '../controllers/chara.js';

const router = express.Router()

router
    .route('/')
    .get(getAllCharas)

router
    .route('/create')
    .post(createChara)

router
    .route('/:id')
    .get(getCharaByID)
router
    .route('/:id/patch')
    .patch(patchChara)

router
    .route('/:id/delete')
    .delete(deleteChara)



export default router;