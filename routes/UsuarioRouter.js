import express from 'express';
import { newUsuario, listUsuarios, getUsuarioById, deleteUsuarioById, updateUsuarioById, 
auth } from '../controllers/UsuarioController.js';

import { validarToken } from '../middlewares/auth.js';
import isAdmin from '../middlewares/isAdmin.js';

const router = express.Router();
// Definimos las rutas de Usuario
router.get('/', validarToken, isAdmin, listUsuarios);
router.get('/:id', getUsuarioById);
router.post('/', newUsuario);
router.delete('/:id', deleteUsuarioById );
router.put('/:id', updateUsuarioById);
router.post('/auth', auth);

export default router;

