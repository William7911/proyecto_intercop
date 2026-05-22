import { useEffect, useState } from 'react';
import api from '../services/api';
import Layout from '../components/Layout';
import Swal from 'sweetalert2';

export default function Categorias() {
    const [categorias, setCategorias] = useState([]);

    const cargarCategorias = async () => {
        try {
            const res = await api.get('/categorias');
            setCategorias(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        cargarCategorias();
    }, []);

    const handleAgregar = () => {
        Swal.fire({
            title: 'Nueva Categoría',
            input: 'text',
            inputPlaceholder: 'Nombre de la categoría',
            showCancelButton: true,
            confirmButtonText: 'Guardar',
            confirmButtonColor: '#0056b3',
            preConfirm: (value) => {
                if (!value) Swal.showValidationMessage('El nombre es obligatorio');
                return value;
            }
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.post('/categorias', { nombre_categoria: result.value });
                    Swal.fire('Creado', 'Categoría guardada con éxito.', 'success');
                    cargarCategorias();
                } catch (error) {
                    Swal.fire('Error', 'No se pudo crear', 'error');
                }
            }
        });
    };

    const handleEditar = (id, nombreActual) => {
        Swal.fire({
            title: 'Editar Categoría',
            input: 'text',
            inputValue: nombreActual,
            showCancelButton: true,
            confirmButtonText: 'Actualizar',
            confirmButtonColor: '#0056b3',
            preConfirm: (value) => {
                if (!value) Swal.showValidationMessage('El nombre es obligatorio');
                return value;
            }
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.put(`/categorias/${id}`, { nombre_categoria: result.value });
                    Swal.fire('Actualizado', 'Categoría modificada.', 'success');
                    cargarCategorias();
                } catch (error) {
                    Swal.fire('Error', 'No se pudo actualizar', 'error');
                }
            }
        });
    };

    const handleEliminar = (id) => {
        Swal.fire({
            title: '¿Eliminar categoría?',
            text: "Se aplicará una eliminación lógica.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc3545',
            confirmButtonText: 'Sí, eliminar'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.delete(`/categorias/${id}`);
                    Swal.fire('Eliminado', 'Registro deshabilitado.', 'success');
                    cargarCategorias();
                } catch (error) {
                    Swal.fire('Error', 'No se pudo eliminar', 'error');
                }
            }
        });
    };

    return (
        <Layout>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="text-secondary fw-bold">Mantenimiento de Categorías</h2>
                <button className="btn btn-primary fw-bold" onClick={handleAgregar}>+ Nueva Categoría</button>
            </div>
            <div className="card shadow-sm border-0">
                <div className="card-body p-0 table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>ID</th>
                                <th>Nombre de Categoría</th>
                                <th className="text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categorias.map(cat => (
                                <tr key={cat.id_categoria}>
                                    <td className="fw-bold">#{cat.id_categoria}</td>
                                    <td>{cat.nombre_categoria}</td>
                                    <td className="text-center">
                                        <button className="btn btn-sm btn-outline-primary me-2 fw-semibold" onClick={() => handleEditar(cat.id_categoria, cat.nombre_categoria)}>Editar</button>
                                        <button className="btn btn-sm btn-outline-danger fw-semibold" onClick={() => handleEliminar(cat.id_categoria)}>Eliminar</button>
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