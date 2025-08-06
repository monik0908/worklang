<?php
// Maneja la petición OPTIONS para CORS antes de cualquier salida
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Permite solicitudes desde cualquier origen
    header("Access-Control-Allow-Origin: *");
    // Permite encabezado Content-Type
    header("Access-Control-Allow-Headers: Content-Type");
    // Permite métodos POST, GET, OPTIONS
    header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
    // Permite envío de credenciales (cookies, etc.)
    header("Access-Control-Allow-Credentials: true");
    // Respuesta exitosa para preflight request
    http_response_code(200);
    exit();
}

// Incluye la conexión a la base de datos PDO
include "conexion.php";

try {
    // Consulta para obtener usuarios junto con su progreso promedio en la tabla progreso
    $stmt = $pdo->query("
        SELECT u.id_usuario, u.nombre, u.email, u.rol, 
               COALESCE(ROUND(AVG(p.porcentaje_completado)), 0) AS progreso
        FROM usuarios u
        LEFT JOIN progreso p ON u.id_usuario = p.id_usuario
        GROUP BY u.id_usuario, u.nombre, u.email, u.rol
    ");

    // Obtiene todos los usuarios con su progreso calculado
    $usuarios = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Para cada usuario recalcula el progreso promedio (opcional / redundante)
    foreach ($usuarios as &$usuario) {
        $id = $usuario['id_usuario'];
        $stmtProgreso = $pdo->prepare("SELECT AVG(porcentaje_completado) as progreso FROM progreso WHERE id_usuario = ?");
        $stmtProgreso->execute([$id]);
        $progreso = $stmtProgreso->fetchColumn();
        // Si no tiene progreso asigna 0, sino redondea el promedio
        $usuario['progreso'] = is_null($progreso) ? 0 : round($progreso);
    }

    // Devuelve la lista de usuarios con su progreso en formato JSON
    echo json_encode($usuarios);
} catch (Exception $e) {
    // En caso de error devuelve JSON con el mensaje
    echo json_encode(["error" => $e->getMessage()]);
}
