import { useEffect, useState } from 'react';
import api from '../services/api';
import Layout from '../components/Layout';
import Swal from 'sweetalert2';

export default function Solicitudes() {
    const [solicitudes, setSolicitudes] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [filtroEstado, setFiltroEstado] = useState('');
    const [filtroCategoria, setFiltroCategoria] = useState('');
    
    // NUEVO ESTADO: Controla la pestaña activa ('operativas' o 'archivo')
    const [pestañaActual, setPestañaActual] = useState('operativas');
    
    const rol = localStorage.getItem('rol'); 

    const cargarDatos = async () => {
        try {
            let url = '/solicitudes?';
            if (filtroEstado) url += `estado=${filtroEstado}&`;
            if (filtroCategoria) url += `id_categoria=${filtroCategoria}`;

            const resSolicitudes = await api.get(url);
            setSolicitudes(resSolicitudes.data);

            const resCategorias = await api.get('/categorias');
            setCategorias(resCategorias.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        cargarDatos();
        // Al cambiar de pestaña, limpiamos el filtro de estado para evitar conflictos
        setFiltroEstado('');
    }, [filtroCategoria, pestañaActual]);

    // Volver a cargar si cambia manualmente el filtro de estado
    useEffect(() => {
        if (filtroEstado) cargarDatos();
    }, [filtroEstado]);

    // FILTRADO EN CLIENTE PARA SEPARAR OPERATIVAS DE ARCHIVO
    const solicitudesFiltradas = solicitudes.filter(sol => {
        if (pestañaActual === 'operativas') {
            return sol.estado_solicitud === 'Pendiente' || sol.estado_solicitud === 'En Proceso';
        } else {
            return sol.estado_solicitud === 'Completada' || sol.estado_solicitud === 'Rechazada';
        }
    });

    const modalNuevaSolicitud = () => {
        const opcionesCategorias = categorias.map(c => `<option value="${c.id_categoria}">${c.nombre_categoria}</option>`).join('');
        
        Swal.fire({
            title: 'Nueva Solicitud Interna',
            html: `
                <select id="swal-categoria" class="form-select mb-3">
                    <option value="">-- Seleccione Categoría --</option>
                    ${opcionesCategorias}
                </select>
                <textarea id="swal-descripcion" class="form-control" rows="4" placeholder="Describa detalladamente su solicitud..."></textarea>
            `,
            showCancelButton: true,
            confirmButtonText: 'Registrar',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#0056b3',
            preConfirm: () => {
                const id_categoria = document.getElementById('swal-categoria').value;
                const descripcion = document.getElementById('swal-descripcion').value;
                if (!id_categoria || !descripcion) {
                    Swal.showValidationMessage('Todos los campos son obligatorios');
                }
                return { id_categoria, descripcion };
            }
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.post('/solicitudes', result.value);
                    Swal.fire('¡Éxito!', 'Solicitud registrada y correo enviado.', 'success');
                    cargarDatos();
                } catch (error) {
                    Swal.fire('Error', 'No se pudo crear la solicitud', 'error');
                }
            }
        });
    };

    const modalEditarEstado = (id, estadoActual) => {
        Swal.fire({
            title: 'Actualizar Estado',
            input: 'select',
            inputOptions: {
                'Pendiente': 'Pendiente',
                'En Proceso': 'En Proceso',
                'Completada': 'Completada',
                'Rechazada': 'Rechazada'
            },
            inputValue: estadoActual,
            showCancelButton: true,
            confirmButtonText: 'Actualizar',
            confirmButtonColor: '#0056b3',
            cancelButtonText: 'Cancelar'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.put(`/solicitudes/${id}`, { estado_solicitud: result.value });
                    Swal.fire('Actualizado', 'Se notificó al usuario por correo.', 'success');
                    cargarDatos();
                } catch (error) {
                    Swal.fire('Error', 'No se pudo actualizar', 'error');
                }
            }
        });
    };

    const handleEliminar = (id) => {
        Swal.fire({
            title: '¿Está seguro?',
            text: "La solicitud se eliminará lógicamente del sistema.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc3545',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.delete(`/solicitudes/${id}`);
                    Swal.fire('Eliminado', 'La solicitud ha sido dada de baja.', 'success');
                    cargarDatos();
                } catch (error) {
                    Swal.fire('Error', 'No se pudo eliminar', 'error');
                }
            }
        });
    };

    const colorEstado = (estado) => {
        switch(estado) {
            case 'Pendiente': return 'badge bg-warning text-dark';
            case 'En Proceso': return 'badge bg-info text-dark';
            case 'Completada': return 'badge bg-success';
            case 'Rechazada': return 'badge bg-danger';
            default: return 'badge bg-secondary';
        }
    };

    return (
        <Layout>
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
                <h2 className="text-secondary fw-bold mb-0">
                    <i className="fas fa-folder-open text-primary me-2"></i>Control de Solicitudes
                </h2>
                <button className="btn btn-primary fw-bold px-4 shadow-sm rounded-pill" onClick={modalNuevaSolicitud}>
                    <i className="fas fa-plus me-2"></i>Nueva Solicitud
                </button>
            </div>

            {/* DISEÑO ÚNICO: Control de Pestañas (Tabs) Estilizadas */}
            <ul className="nav nav-pills mb-3 bg-white p-2 rounded-3 shadow-sm border">
                <li className="nav-item me-2">
                    <button 
                        className={`nav-link fw-semibold px-4 rounded-pill ${pestañaActual === 'operativas' ? 'active btn-primary' : 'text-secondary'}`}
                        onClick={() => setPestañaActual('operativas')}
                    >
                        <i className="fas fa-tasks me-2"></i>Bandeja Activa
                    </button>
                </li>
                <li className="nav-item">
                    <button 
                        className={`nav-link fw-semibold px-4 rounded-pill ${pestañaActual === 'archivo' ? 'active bg-secondary text-white' : 'text-secondary'}`}
                        onClick={() => setPestañaActual('archivo')}
                    >
                        <i className="fas fa-archive me-2"></i>Vista de Archivo
                    </button>
                </li>
            </ul>

            {/* Barra de Filtros Dinámicos */}
            <div className="card shadow-sm mb-4 border-0">
                <div className="card-body row g-3">
                    <div className="col-md-5">
                        <label className="form-label text-muted fw-semibold small">Filtrar por Categoría</label>
                        <select className="form-select" value={filtroCategoria} onChange={(e) => setFiltroCategoria(e.target.value)}>
                            <option value="">Todas las categorías</option>
                            {categorias.map(cat => (
                                <option key={cat.id_categoria} value={cat.id_categoria}>{cat.nombre_categoria}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-5">
                        <label className="form-label text-muted fw-semibold small">Sub-filtrar por Estado Específico</label>
                        <select className="form-select" value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
                            <option value="">Ver todos los de esta pestaña</option>
                            {pestañaActual === 'operativas' ? (
                                <>
                                    <option value="Pendiente">Pendiente</option>
                                    <option value="En Proceso">En Proceso</option>
                                </>
                            ) : (
                                <>
                                    <option value="Completada">Completada</option>
                                    <option value="Rechazada">Rechazada</option>
                                </>
                            )}
                        </select>
                    </div>
                    <div className="col-md-2 d-flex align-items-end">
                        <button className="btn btn-outline-secondary w-100 fw-semibold" onClick={() => { setFiltroEstado(''); setFiltroCategoria(''); }}>
                            Limpiar
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabla de Resultados con animación FadeIn al cambiar de vista */}
            <div className="card shadow-sm border-0 animate__animated animate__fadeIn animate__fast" key={pestañaActual}>
                <div className="card-body p-0 table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>ID</th>
                                <th>Fecha</th>
                                <th>Solicitante</th>
                                <th>Categoría</th>
                                <th>Descripción</th>
                                <th>Estado</th>
                                <th className="text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {solicitudesFiltradas.length > 0 ? solicitudesFiltradas.map(sol => (
                                <tr key={sol.id_solicitud}>
                                    <td className="fw-bold text-muted">#{sol.id_solicitud}</td>
                                    
                                    {/* COLUMNA FECHA: Muestra Creación y subtexto si hubo inicio de proceso */}
                                    <td>
                                        <div className="fw-semibold">{new Date(sol.fecha_creacion).toLocaleDateString()}</div>
                                        <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                                            <i className="fas fa-clock me-1"></i>
                                            Creada
                                        </div>
                                    </td>
                                    
                                    <td>{sol.solicitante}</td>
                                    <td>{sol.nombre_categoria}</td>
                                    <td className="text-truncate" style={{maxWidth: '250px'}}>{sol.descripcion}</td>
                                    
                                    {/* COLUMNA ESTADO: Muestra el Badge y la fecha del último evento */}
                                    <td>
                                        <span className={colorEstado(sol.estado_solicitud)}>{sol.estado_solicitud}</span>
                                        <div className="text-muted mt-1" style={{ fontSize: '0.75rem', fontWeight: '500' }}>
                                            {sol.estado_solicitud === 'En Proceso' && sol.fecha_en_proceso && (
                                                <span className="text-info"><i className="fas fa-play-circle me-1"></i>{new Date(sol.fecha_en_proceso).toLocaleDateString()}</span>
                                            )}
                                            {sol.estado_solicitud === 'Completada' && sol.fecha_completada && (
                                                <span className="text-success"><i className="fas fa-check-circle me-1"></i>{new Date(sol.fecha_completada).toLocaleDateString()}</span>
                                            )}
                                            {sol.estado_solicitud === 'Rechazada' && sol.fecha_rechazada && (
                                                <span className="text-danger"><i className="fas fa-times-circle me-1"></i>{new Date(sol.fecha_rechazada).toLocaleDateString()}</span>
                                            )}
                                        </div>
                                    </td>
                                    
                                    <td className="text-center">
                                        {rol !== '3' && (
                                            <button className="btn btn-sm btn-outline-primary me-2 fw-semibold rounded-pill px-3" onClick={() => modalEditarEstado(sol.id_solicitud, sol.estado_solicitud)}>
                                                <i className="fas fa-cog me-1"></i> Gestionar
                                            </button>
                                        )}
                                        {rol === '1' && (
                                            <button className="btn btn-sm btn-outline-danger fw-semibold rounded-pill px-3" onClick={() => handleEliminar(sol.id_solicitud)}>
                                                <i className="fas fa-trash-alt me-1"></i> Eliminar
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="7" className="text-center py-5 text-muted">
                                        <i className="fas fa-inbox fs-2 mb-2 d-block text-secondary"></i>
                                        No hay registros en esta sección.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}