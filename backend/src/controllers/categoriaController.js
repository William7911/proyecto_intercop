const pool = require('../config/db');

// Obtener todas las categorías activas
exports.obtenerCategorias = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM categorias WHERE estado_registro = TRUE');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener las categorías' });
    }
};

// Crear una nueva categoría
exports.crearCategoria = async (req, res) => {
    const { nombre_categoria } = req.body;
    
    if (!nombre_categoria) {
        return res.status(400).json({ mensaje: 'El nombre de la categoría es obligatorio' });
    }

    try {
        const [result] = await pool.query(
            'INSERT INTO categorias (nombre_categoria) VALUES (?)', 
            [nombre_categoria]
        );
        res.status(201).json({ 
            mensaje: 'Categoría creada con éxito', 
            id_categoria: result.insertId 
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al crear la categoría' });
    }
};

// Actualizar una categoría existente
exports.actualizarCategoria = async (req, res) => {
    const { id } = req.params;
    const { nombre_categoria } = req.body;

    try {
        const [result] = await pool.query(
            'UPDATE categorias SET nombre_categoria = ? WHERE id_categoria = ?',
            [nombre_categoria, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Categoría no encontrada' });
        }

        res.json({ mensaje: 'Categoría actualizada correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar la categoría' });
    }
};

// Eliminar lógicamente una categoría
exports.eliminarCategoria = async (req, res) => {
    const { id } = req.params;

    try {
        // En lugar de DELETE, actualizamos el estado_registro a FALSE
        const [result] = await pool.query(
            'UPDATE categorias SET estado_registro = FALSE WHERE id_categoria = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Categoría no encontrada' });
        }

        res.json({ mensaje: 'Categoría eliminada correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al eliminar la categoría' });
    }
};