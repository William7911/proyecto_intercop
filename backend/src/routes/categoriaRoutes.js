const express = require('express');
const router = express.Router();
const categoriaController = require('../controllers/categoriaController');

// Definición de las rutas del ABC
router.get('/', categoriaController.obtenerCategorias);
router.post('/', categoriaController.crearCategoria);
router.put('/:id', categoriaController.actualizarCategoria);
router.delete('/:id', categoriaController.eliminarCategoria);

module.exports = router;