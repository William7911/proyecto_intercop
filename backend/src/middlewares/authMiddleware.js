const jwt = require('jsonwebtoken');

// Verifica si el usuario tiene un token válido
exports.verificarToken = (req, res, next) => {
    const token = req.header('Authorization');
    
    if (!token) {
        return res.status(401).json({ mensaje: 'Acceso denegado. No hay token de autenticación.' });
    }

    try {
        // Formato esperado: "Bearer <token>"
        const tokenLimpio = token.split(' ')[1];
        const verificado = jwt.verify(tokenLimpio, process.env.JWT_SECRET);
        req.usuario = verificado; // Inyecta los datos del usuario en la petición
        next();
    } catch (error) {
        res.status(400).json({ mensaje: 'Token no válido.' });
    }
};

// Verifica si el usuario es Administrador
exports.esAdmin = (req, res, next) => {
    // Asumiendo que el ID 1 en tu BD es 'Administrador'
    if (req.usuario.id_rol !== 1) {
        return res.status(403).json({ mensaje: 'Acceso denegado. Se requiere rol de Administrador.' });
    }
    next();
};