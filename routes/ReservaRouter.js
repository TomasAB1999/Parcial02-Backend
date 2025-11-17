import express from "express";

import { newReserva, listReservas, getReservaById, deleteReservaById, updateReservaById } from '../controllers/ReservaController.js';
import { validarToken } from "../middlewares/auth.js";

const router = express.Router();

router.use( validarToken );

router.get('/',     listReservas );
router.get('/:id',     getReservaById );
router.post('/',    newReserva);
router.put('/:id',  updateReservaById );
router.delete('/:id',  deleteReservaById);

export default router
