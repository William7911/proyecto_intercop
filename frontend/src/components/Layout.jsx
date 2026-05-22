import { Link, useNavigate } from "react-router-dom";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const rol = localStorage.getItem("rol");
  const nombreUsuario = localStorage.getItem("nombre") || "Colaborador";

  const cerrarSesion = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark navbar-custom shadow pb-2 pt-2">
        <div className="container d-flex flex-wrap align-items-center justify-content-between">
          {/* Logo de la empresa con imagen real y animación */}
          <Link
            className="navbar-brand d-flex align-items-center fw-bold brand-text fs-4 me-auto"
            to="/bienvenida"
          >
            <img
              src="/logo-intercop.jpg"
              alt="Logo INTERCOP"
              className="me-2 animate__animated animate__flipInX"
              style={{ height: "35px", width: "auto", objectFit: "contain" }}
            />
            INTERCOP
          </Link>

          {/* Controles visibles en Móvil (Nombre, Salir, Hamburguesa) */}
          <div className="d-flex align-items-center order-lg-last">
            <span className="text-info me-3 fw-semibold small">
              <i className="fas fa-user-circle fs-5 align-middle me-1"></i>
              {/* Ocultamos el texto en pantallas muy pequeñas, dejamos solo el ícono */}
              <span className="align-middle d-none d-sm-inline">
                {" "}
                {nombreUsuario}
              </span>
            </span>

            <button
              className="btn btn-outline-light btn-sm fw-bold px-2 rounded-pill me-2"
              onClick={cerrarSesion}
              title="Cerrar Sesión"
            >
              <i className="fas fa-sign-out-alt"></i>
              <span className="d-none d-sm-inline ms-1">Salir</span>
            </button>

            <button
              className="navbar-toggler border-0 px-1"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#menuNavegacion"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>

          {/* Enlaces del Menú Colapsable */}
          <div className="collapse navbar-collapse" id="menuNavegacion">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 mt-3 mt-lg-0 ms-lg-4">
              <li className="nav-item">
                <Link className="nav-link text-light" to="/dashboard">
                  <i className="fas fa-chart-pie me-2"></i>Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-light" to="/solicitudes">
                  <i className="fas fa-clipboard-list me-2"></i>Solicitudes
                </Link>
              </li>
              {rol === "1" && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link text-light" to="/categorias">
                      <i className="fas fa-tags me-2"></i>Categorías
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link text-light" to="/usuarios">
                      <i className="fas fa-users-cog me-2"></i>Usuarios
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
      <div className="container mt-4 animate__animated animate__fadeIn">
        {children}
      </div>
    </div>
  );
}
