import express from "express";

import { newCancha, listCanchas, getCanchaById, deleteCanchaById, updateCanchaById } from '../controllers/CanchaController.js';
import { validarToken } from "../middlewares/auth.js";
import isAdmin from "../middlewares/isAdmin.js";

const router = express.Router();

router.use( validarToken );

router.get('/',     listCanchas );
router.get('/:id',     getCanchaById );
router.post('/',    isAdmin, newCancha);
router.put('/:id',  isAdmin, updateCanchaById );
router.delete('/:id',  isAdmin, deleteCanchaById);

export default router
