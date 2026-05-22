import { useEffect, useState } from 'react';
import api from '../services/api';
import Layout from '../components/Layout';
import Swal from 'sweetalert2';

export default function Usuarios() {
    const [usuarios, setUsuarios] = useState([]);

    const cargarUsuarios = async () => {
        try {
            const res = await api.get('/usuarios');
            setUsuarios(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        cargarUsuarios();
    }, []);

    const handleAgregar = () => {
        Swal.fire({
            title: 'Registrar Nuevo Usuario',
            html: `
                <input id="swal-u-nombre" class="form-control mb-2" placeholder="Nombre completo">
                <input id="swal-u-correo" type="email" class="form-control mb-2" placeholder="Correo electrónico">
                <input id="swal-u-pass" type="password" class="form-control mb-2" placeholder="Contraseña">
                <select id="swal-u-rol" class="form-select">
                    <option value="1">Administrador</option>
                    <option value="2">Operador</option>
                    <option value="3">Consulta</option>
                </select>
            `,
            showCancelButton: true,
            confirmButtonText: 'Registrar',
            confirmButtonColor: '#0056b3',
            preConfirm: () => {
                const nombre = document.getElementById('swal-u-nombre').value;
                const correo = document.getElementById('swal-u-correo').value;
                const password = document.getElementById('swal-u-pass').value;
                const id_rol = document.getElementById('swal-u-rol').value;
                if (!nombre || !correo || !password || !id_rol) {
                    Swal.showValidationMessage('Todos los campos son obligatorios');
                }
                return { nombre, correo, password, id_rol: parseInt(id_rol) };
            }
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.post('/usuarios', result.value);
                    Swal.fire('Creado', 'Usuario guardado con éxito.', 'success');
                    cargarUsuarios();
                } catch (error) {
                    Swal.fire('Error', error.response?.data?.mensaje || 'No se pudo crear', 'error');
                }
            }
        });
    };

    const handleEliminar = (id) => {
        Swal.fire({
            title: '¿Dar de baja usuario?',
            text: "Se aplicará una desactivación lógica en el sistema.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc3545',
            confirmButtonText: 'Confirmar'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.delete(`/usuarios/${id}`);
                    Swal.fire('Desactivado', 'El usuario ha sido deshabilitado.', 'success');
                    cargarUsuarios();
                } catch (error) {
                    Swal.fire('Error', 'No se pudo dar de baja', 'error');
                }
            }
        });
    };

    return (
        <Layout>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="text-secondary fw-bold">Control de Usuarios</h2>
                <button className="btn btn-primary fw-bold" onClick={handleAgregar}>+ Nuevo Usuario</button>
            </div>
            <div className="card shadow-sm border-0">
                <div className="card-body p-0 table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Correo</th>
                                <th>Rol de Acceso</th>
                                <th className="text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {usuarios.map(u => (
                                <tr key={u.id_usuario}>
                                    <td className="fw-bold">#{u.id_usuario}</td>
                                    <td>{u.nombre}</td>
                                    <td>{u.correo}</td>
                                    <td><span className="badge bg-secondary px-2 py-1">{u.nombre_rol}</span></td>
                                    <td className="text-center">
                                        <button className="btn btn-sm btn-outline-danger fw-semibold" onClick={() => handleEliminar(u.id_usuario)}>Baja</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}