const bcrypt = require('bcryptjs');
const pool = require('./src/config/db');

async function restaurarAcceso() {
    try {
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash('admin123', salt);

        const [result] = await pool.query(
            'UPDATE usuarios SET password_hash = ? WHERE correo = ?', 
            [hash, 'admin@intercop.com']
        );

        if (result.affectedRows > 0) {
            console.log('✅ Éxito: La contraseña de admin@intercop.com fue forzada a: admin123');
        }
    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        process.exit(0);
    }
}
restaurarAcceso();