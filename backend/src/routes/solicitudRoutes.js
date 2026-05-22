const express = require('express');
const router = express.Router();
const solicitudController = require('../controllers/solicitudController');
const { verificarToken } = require('../middlewares/authMiddleware');

router.get('/', verificarToken, solicitudController.obtenerSolicitudes);
router.post('/', verificarToken, solicitudController.crearSolicitud);
router.put('/:id', verificarToken, solicitudController.actualizarEstado);
router.delete('/:id', verificarToken, solicitudController.eliminarSolicitud);

module.exports = router;