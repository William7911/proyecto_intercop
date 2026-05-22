const pool = require('../config/db');
const { enviarNotificacion } = require('../utils/emailService');

exports.obtenerSolicitudes = async (req, res) => {
    const { estado, fecha, id_categoria } = req.query;
    const id_rol = req.usuario.id_rol;
    const id_usuario = req.usuario.id_usuario;

    // Se agregaron las nuevas columnas de fecha al SELECT
    let query = `
        SELECT s.id_solicitud, s.descripcion, s.estado_solicitud, s.fecha_creacion, 
               s.fecha_en_proceso, s.fecha_completada, s.fecha_rechazada,
               u.nombre AS solicitante, c.nombre_categoria 
        FROM solicitudes s
        JOIN usuarios u ON s.id_usuario = u.id_usuario
        JOIN categorias c ON s.id_categoria = c.id_categoria
        WHERE s.estado_registro = TRUE
    `;
    const params = [];

    // Aislamiento de datos para el Rol Consulta (ID 3)
    if (id_rol === 3) {
        query += ' AND s.id_usuario = ?';
        params.push(id_usuario);
    }

    if (estado) {
        query += ' AND s.estado_solicitud = ?';
        params.push(estado);
    }
    if (fecha) {
        query += ' AND DATE(s.fecha_creacion) = ?';
        params.push(fecha);
    }
    if (id_categoria) {
        query += ' AND s.id_categoria = ?';
        params.push(id_categoria);
    }

    query += ' ORDER BY s.fecha_creacion DESC';

    try {
        const [rows] = await pool.query(query, params);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener solicitudes' });
    }
};

exports.crearSolicitud = async (req, res) => {
    const { id_categoria, descripcion } = req.body;
    const id_usuario = req.usuario.id_usuario; 
    const correoPersonal = req.usuario.correo; // <-- Atrapamos el correo del token

    try {
        const [result] = await pool.query(
            'INSERT INTO solicitudes (id_usuario, id_categoria, descripcion) VALUES (?, ?, ?)',
            [id_usuario, id_categoria, descripcion]
        );

        // DISPARADOR 1: Correo de confirmación al propio colaborador (Correo Personal)
        await enviarNotificacion(
            correoPersonal, 
            'Confirmación: Solicitud Registrada', 
            `Hola <b>${req.usuario.nombre}</b>, hemos recibido tu solicitud con éxito y se encuentra en estado Pendiente.<br><br><b>Detalle:</b> ${descripcion}`
        );

        // (Opcional) DISPARADOR 2: Mantener el aviso al Administrador
        const [admins] = await pool.query('SELECT correo FROM usuarios WHERE id_rol = 1 LIMIT 1');
        if (admins.length > 0) {
            await enviarNotificacion(
                admins[0].correo, 
                'Nueva Solicitud Pendiente de Gestión', 
                `El colaborador <b>${req.usuario.nombre}</b> ha registrado una nueva solicitud en el sistema.`
            );
        }

        res.status(201).json({ mensaje: 'Solicitud creada con éxito', id_solicitud: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al crear la solicitud' });
    }
};

exports.actualizarEstado = async (req, res) => {
    const { id } = req.params;
    const { estado_solicitud } = req.body;

    try {
        // 1. Lógica de Trazabilidad: Determinar qué columna de fecha actualizar
        let columnaFecha = '';
        if (estado_solicitud === 'En Proceso') columnaFecha = 'fecha_en_proceso';
        else if (estado_solicitud === 'Completada') columnaFecha = 'fecha_completada';
        else if (estado_solicitud === 'Rechazada') columnaFecha = 'fecha_rechazada';

        // 2. Construir la consulta SQL dinámica
        let queryUpdate = 'UPDATE solicitudes SET estado_solicitud = ?';
        let paramsUpdate = [estado_solicitud];

        if (columnaFecha) {
            queryUpdate += `, ${columnaFecha} = CURRENT_TIMESTAMP`;
        }
        queryUpdate += ' WHERE id_solicitud = ?';
        paramsUpdate.push(id);

        // 3. Ejecutar la actualización
        await pool.query(queryUpdate, paramsUpdate);
        
        // 4. Lógica de Notificación por Correo
        const [datos] = await pool.query(`
            SELECT u.correo, u.nombre FROM solicitudes s 
            JOIN usuarios u ON s.id_usuario = u.id_usuario WHERE s.id_solicitud = ?
        `, [id]);

        if (datos.length > 0) {
            await enviarNotificacion(
                datos[0].correo, 
                'Actualización de tu Solicitud', 
                `Hola <b>${datos[0].nombre}</b>, el departamento de operaciones ha cambiado el estado de tu solicitud a: <b>${estado_solicitud}</b>.`
            );
        }

        res.json({ mensaje: 'Estado y trazabilidad actualizados correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar solicitud' });
    }
};

exports.eliminarSolicitud = async (req, res) => {
    const { id } = req.params;
    try {
        // 1. Obtener el correo y datos del solicitante ANTES de eliminar
        const [datos] = await pool.query(`
            SELECT u.correo, u.nombre, s.descripcion 
            FROM solicitudes s 
            JOIN usuarios u ON s.id_usuario = u.id_usuario 
            WHERE s.id_solicitud = ?
        `, [id]);

        // 2. Ejecutar la eliminación lógica
        await pool.query('UPDATE solicitudes SET estado_registro = FALSE WHERE id_solicitud = ?', [id]);
        
        // 3. Si encontramos al dueño, le enviamos el correo
        if (datos.length > 0) {
            await enviarNotificacion(
                datos[0].correo, 
                'Atención: Tu Solicitud ha sido eliminada', 
                `Hola <b>${datos[0].nombre}</b>, te informamos que tu solicitud con detalle "<i>${datos[0].descripcion}</i>" ha sido dada de baja del sistema por el departamento de Administración.`
            );
        }

        res.json({ mensaje: 'Solicitud eliminada lógicamente y correo enviado' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al eliminar solicitud' });
    }
};