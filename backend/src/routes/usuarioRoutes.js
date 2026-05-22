const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const { verificarToken, esAdmin } = require('../middlewares/authMiddleware');

// Solo los Administradores pueden gestionar usuarios
router.get('/', verificarToken, esAdmin, usuarioController.obtenerUsuarios);
router.post('/', verificarToken, esAdmin, usuarioController.crearUsuario);
router.delete('/:id', verificarToken, esAdmin, usuarioController.eliminarUsuario);

module.exports = router;