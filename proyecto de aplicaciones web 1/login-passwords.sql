-- =====================================================
-- Contraseñas de prueba para poder iniciar sesión
-- Ejecutar en MySQL Workbench sobre alquiler_autos2026
-- =====================================================
USE alquiler_autos2026;

-- Si Workbench da el error 1175 (safe update mode), esta línea lo evita
SET SQL_SAFE_UPDATES = 0;

UPDATE usuario SET password = 'admin123'    WHERE email = 'carlos@gmail.com';  -- ADMINISTRADOR
UPDATE usuario SET password = 'empleado123' WHERE email = 'maria@gmail.com';   -- EMPLEADO
UPDATE usuario SET password = 'empleado123' WHERE email = 'jose@gmail.com';    -- EMPLEADO
UPDATE usuario SET password = 'cliente123'  WHERE email = 'ana@gmail.com';     -- CLIENTE

SET SQL_SAFE_UPDATES = 1;

-- Verificar
SELECT u.email, u.password, r.nombre_rol
FROM usuario u JOIN roles r ON r.id_rol = u.id_rol;
