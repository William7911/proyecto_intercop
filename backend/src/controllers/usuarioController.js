const pool = require('../config/db');
const bcrypt = require('bcryptjs');

exports.obtenerUsuarios = async (req, res) => {
    try {
        // Hacemos un JOIN para mostrar el nombre del rol en lugar de solo el número
        const query = `
            SELECT u.id_usuario, u.nombre, u.correo, u.estado_registro, r.nombre_rol 
            FROM usuarios u 
            JOIN roles r ON u.id_rol = r.id_rol 
            WHERE u.estado_registro = TRUE
        `;
        const [rows] = await pool.query(query);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener usuarios' });
    }
};

exports.crearUsuario = async (req, res) => {
    const { nombre, correo, password, id_rol } = req.body;

    // ----------------------------------------------------------------------
    // REGLA DE NEGOCIO: Validación estricta de Dominio Corporativo
    // ----------------------------------------------------------------------
    const dominioCorporativo = '@intercop.com';
    
    // Convertimos el correo a minúsculas por seguridad y verificamos el final
    if (!correo.toLowerCase().endsWith(dominioCorporativo)) {
        return res.status(403).json({ 
            mensaje: `Acceso denegado. Solo se permiten cuentas corporativas con el dominio ${dominioCorporativo}` 
        });
    }

    try {
        // ... (Aquí va tu código normal de bcrypt y el INSERT a MySQL) ...
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear usuario' });
    }
};

exports.eliminarUsuario = async (req, res) => {
    const { id } = req.params;
    try {
        // Eliminación lógica del requisito número 10
        await pool.query('UPDATE usuarios SET estado_registro = FALSE WHERE id_usuario = ?', [id]);
        res.json({ mensaje: 'Usuario eliminado lógicamente' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar usuario' });
    }
};