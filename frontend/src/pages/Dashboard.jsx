import { useEffect, useState } from 'react';
import api from '../services/api';
// IMPORTANTE: Asegúrate de que esta línea exista
import Layout from '../components/Layout'; 

export default function Dashboard() {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/dashboard');
                setStats(response.data);
            } catch (error) {
                console.error("Error cargando estadísticas", error);
            }
        };
        fetchStats();
    }, []);

    // IMPORTANTE: El return debe empezar con <Layout>
    return (
        <Layout>
            <h2 className="mb-4 text-secondary">Dashboard Estadístico</h2>
            {stats && (
                <div className="row">
                    <div className="col-md-3">
                        <div className="card text-white bg-primary mb-3 shadow border-0">
                            <div className="card-body">
                                <h5 className="card-title">Total Solicitudes</h5>
                                <h2 className="fw-bold">{stats.total_solicitudes}</h2>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card text-white bg-warning mb-3 shadow border-0">
                            <div className="card-body">
                                <h5 className="card-title">Pendientes</h5>
                                <h2 className="fw-bold text-dark">{stats.pendientes}</h2>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card text-white bg-info mb-3 shadow border-0">
                            <div className="card-body">
                                <h5 className="card-title">En Proceso</h5>
                                <h2 className="fw-bold">{stats.en_proceso}</h2>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card text-white bg-success mb-3 shadow border-0">
                            <div className="card-body">
                                <h5 className="card-title">Completadas</h5>
                                <h2 className="fw-bold">{stats.completadas}</h2>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </Layout>
    );
}