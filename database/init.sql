-- Usar la base de datos configurada en el docker-compose
USE intercop_db;

-- 1. Tabla de Roles (No lleva eliminación lógica porque son fijos)
CREATE TABLE roles (
    id_rol INT AUTO_INCREMENT PRIMARY KEY,
    nombre_rol VARCHAR(50) NOT NULL UNIQUE
);

-- 2. Tabla de Categorías
CREATE TABLE categorias (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nombre_categoria VARCHAR(100) NOT NULL,
    estado_registro BOOLEAN DEFAULT TRUE -- TRUE = Activo, FALSE = Eliminado lógicamente
);

-- 3. Tabla de Usuarios
CREATE TABLE usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    id_rol INT NOT NULL,
    estado_registro BOOLEAN DEFAULT TRUE,
    CONSTRAINT fk_usuario_rol FOREIGN KEY (id_rol) REFERENCES roles(id_rol)
);

-- 4. Tabla de Solicitudes (Actualizada con Trazabilidad)
CREATE TABLE solicitudes (
    id_solicitud INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    id_categoria INT NOT NULL,
    descripcion TEXT NOT NULL,
    estado_solicitud ENUM('Pendiente', 'En Proceso', 'Completada', 'Rechazada') DEFAULT 'Pendiente',
    
    -- Trazabilidad de tiempos
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP, -- Equivale a la fecha "Pendiente"
    fecha_en_proceso DATETIME NULL,
    fecha_completada DATETIME NULL,
    fecha_rechazada DATETIME NULL,
    
    estado_registro BOOLEAN DEFAULT TRUE,
    CONSTRAINT fk_solicitud_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
    CONSTRAINT fk_solicitud_categoria FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
);

-- --------------------------------------------------------
-- INSERCIÓN DE DATOS INICIALES (Para hacer pruebas rápido)
-- --------------------------------------------------------

-- Insertar roles obligatorios
INSERT INTO roles (nombre_rol) VALUES ('Administrador'), ('Operador'), ('Consulta');

-- Insertar algunas categorías de ejemplo
INSERT INTO categorias (nombre_categoria) VALUES 
('Soporte Tecnico'), 
('Recursos Humanos'), 
('Mantenimiento de Instalaciones');

-- Insertar un usuario Administrador por defecto (Contraseña: admin123 - Nota: En el backend usaremos bcrypt, aquí simulamos el hash para que el login funcione en las primeras pruebas)
-- Asumimos que el hash de "admin123" será validado o lo insertamos en texto plano SOLO para la fase de desarrollo temprana.
-- Lo ideal es usar un hash real generado por bcrypt. Por ahora, dejamos un placeholder.
INSERT INTO usuarios (nombre, correo, password_hash, id_rol) 
VALUES ('Admin Principal', 'admin@intercop.com', '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa', 1);