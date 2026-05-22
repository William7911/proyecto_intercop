import Layout from '../components/Layout';
import { Link } from 'react-router-dom';

export default function Bienvenida() {
    return (
        <Layout>
            <div className="p-5 mb-4 bg-white rounded-4 shadow-sm animate__animated animate__fadeInDown text-center border-top border-4 border-info">
                <div className="container-fluid py-5">
                    <div className="display-1 text-info mb-3 animate__animated animate__pulse animate__infinite">
                        <i className="fas fa-network-wired"></i>
                    </div>
                    <h1 className="display-4 fw-bold text-dark">Portal Operativo INTERCOP</h1>
                    <p className="col-md-8 mx-auto fs-5 text-muted mt-3">
                        Plataforma centralizada para la gestión, control logístico y seguimiento en tiempo real de las solicitudes internas de colaboradores.
                    </p>
                    <Link to="/solicitudes" className="btn btn-lg btn-primary mt-4 fw-bold px-5 rounded-pill shadow">
                        <i className="fas fa-paper-plane me-2"></i> Iniciar Gestión
                    </Link>
                </div>
            </div>
            
            <div className="row mt-4 animate__animated animate__fadeInUp animate__delay-1s">
                <div className="col-md-4 text-center mb-3">
                    <i className="fas fa-bolt fs-2 text-warning mb-2"></i>
                    <h5 className="fw-bold">Alta Disponibilidad</h5>
                    <p className="text-muted small">Respuestas rápidas a cada solicitud operativa.</p>
                </div>
                <div className="col-md-4 text-center mb-3">
                    <i className="fas fa-shield-alt fs-2 text-success mb-2"></i>
                    <h5 className="fw-bold">Control de Accesos</h5>
                    <p className="text-muted small">Seguridad estructurada por roles de usuario.</p>
                </div>
                <div className="col-md-4 text-center mb-3">
                    <i className="fas fa-envelope-open-text fs-2 text-primary mb-2"></i>
                    <h5 className="fw-bold">Notificaciones Activas</h5>
                    <p className="text-muted small">Alertas automáticas vía correo electrónico.</p>
                </div>
            </div>
        </Layout>
    );
}