const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json()); // Permite recibir JSON en el body

// Ruta de prueba
app.get('/api/health', (req, res) => {
    res.json({ message: 'API de INTERCOP funcionando correctamente' });
});

// Registrar las rutas reales
app.use('/api/categorias', require('./routes/categoriaRoutes'));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/usuarios', require('./routes/usuarioRoutes'));

app.use('/api/solicitudes', require('./routes/solicitudRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});