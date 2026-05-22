const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
    const { correo, password } = req.body;

    try {
        // 1. Buscar al usuario por correo
        const [usuarios] = await pool.query('SELECT * FROM usuarios WHERE correo = ? AND estado_registro = TRUE', [correo]);
        
        if (usuarios.length === 0) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado o inactivo' });
        }

        const usuario = usuarios[0];

        // 2. Verificar contraseña
        const passwordValida = await bcrypt.compare(password, usuario.password_hash);
        if (!passwordValida) {
            return res.status(401).json({ mensaje: 'Contraseña incorrecta' });
        }

        // 3. Generar JWT (Incluimos el rol para validar accesos en el frontend)
        const token = jwt.sign(
            { id_usuario: usuario.id_usuario, 
            id_rol: usuario.id_rol, 
            nombre: usuario.nombre,
            correo: usuario.correo 
        },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

res.json({ mensaje: 'Login exitoso', token, rol: usuario.id_rol, nombre: usuario.nombre });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor al intentar iniciar sesión' });
    }
};