const pool = require('../config/db');

exports.obtenerEstadisticas = async (req, res) => {
    try {
        // Ejecutamos varias consultas en paralelo para mayor velocidad
        const [totales] = await pool.query(`
            SELECT 
                COUNT(*) AS total_solicitudes,
                SUM(CASE WHEN estado_solicitud = 'Pendiente' THEN 1 ELSE 0 END) AS pendientes,
                SUM(CASE WHEN estado_solicitud = 'En Proceso' THEN 1 ELSE 0 END) AS en_proceso,
                SUM(CASE WHEN estado_solicitud = 'Completada' THEN 1 ELSE 0 END) AS completadas
            FROM solicitudes WHERE estado_registro = TRUE
        `);

        res.json(totales[0]);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al cargar estadísticas' });
    }
};