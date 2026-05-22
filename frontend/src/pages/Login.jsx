import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Swal from 'sweetalert2';

export default function Login() {
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

 const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/auth/login', { correo, password });
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('rol', response.data.rol);
            // NUEVA LÍNEA: Guardamos el nombre del usuario
            localStorage.setItem('nombre', response.data.nombre);
            
            Swal.fire({
                icon: 'success',
                title: 'Bienvenido',
                text: 'Inicio de sesión exitoso',
                timer: 1500,
                showConfirmButton: false
            });
            
            navigate('/dashboard');
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: error.response?.data?.mensaje || 'Error de conexión'
            });
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card shadow p-4" style={{ width: '400px' }}>
                <div className="text-center mb-4">
                    <h3 className="text-primary fw-bold">INTERCOP</h3>
                    <p className="text-muted">Sistema de Solicitudes Internas</p>
                </div>
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label className="form-label">Correo Electrónico</label>
                        <input 
                            type="email" 
                            className="form-control" 
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            required 
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Contraseña</label>
                        <input 
                            type="password" 
                            className="form-control" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-100 fw-bold">
                        Ingresar
                    </button>
                </form>
            </div>
        </div>
    );
}