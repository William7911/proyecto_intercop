import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Solicitudes from './pages/Solicitudes';
import Categorias from './pages/Categorias'; // NUEVA IMPORTACIÓN
import Usuarios from './pages/Usuarios';     // NUEVA IMPORTACIÓN
import Bienvenida from './pages/Bienvenida';

const RutaProtegida = ({ children }) => {
    const token = localStorage.getItem('token');
    if (!token) return <Navigate to="/" />;
    return children;
};

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<RutaProtegida><Dashboard /></RutaProtegida>} />
                <Route path="/solicitudes" element={<RutaProtegida><Solicitudes /></RutaProtegida>} />
                
                {/* NUEVAS RUTAS CONECTADAS */}
                <Route path="/categorias" element={<RutaProtegida><Categorias /></RutaProtegida>} />
                <Route path="/usuarios" element={<RutaProtegida><Usuarios /></RutaProtegida>} />
                <Route path="/bienvenida" element={<RutaProtegida><Bienvenida /></RutaProtegida>} />
            </Routes>
        </Router>
    );
}

export default App;