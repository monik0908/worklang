<?php
// Permitir solicitudes desde cualquier origen (CORS)
header("Access-Control-Allow-Origin: *");

// Permitir los métodos HTTP GET, POST y OPTIONS
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

// Permitir encabezados como Content-Type
header("Access-Control-Allow-Headers: Content-Type");

// Especificar que la respuesta será en formato JSON
header('Content-Type: application/json');

// Manejo de solicitudes preflight (OPTIONS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Responder con 200 OK sin hacer más procesamiento
    http_response_code(200);
    exit();
}

// Incluir archivo de conexión a la base de datos ($pdo)
include "conexion.php";

try {
    // --------------------------
    // 1. Total de usuarios únicos con progreso registrado
    // --------------------------
    $stmt = $pdo->prepare("SELECT COUNT(DISTINCT id_usuario) AS totalUsuarios FROM progreso WHERE id_usuario IS NOT NULL AND id_usuario != 0");
    $stmt->execute();
    $totalUsuarios = $stmt->fetch(PDO::FETCH_ASSOC)['totalUsuarios'];

    // --------------------------
    // 2. Conteo de módulos agrupados por categoría
    // --------------------------
    $stmt = $pdo->prepare("SELECT categoria, COUNT(*) as cantidad FROM lecciones GROUP BY categoria");
    $stmt->execute();
    $categorias = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Inicializa contadores por categoría
    $camareros = 0;
    $recepcionistas = 0;

    // Recorre las categorías y asigna cantidades según nombre
    foreach ($categorias as $cat) {
        if (strtolower($cat['categoria']) === 'camarero') {
            $camareros = $cat['cantidad'];
        } elseif (strtolower($cat['categoria']) === 'recepcionista') {
            $recepcionistas = $cat['cantidad'];
        }
    }

    // --------------------------
    // 3. Total de módulos (lecciones)
    // --------------------------
    $stmt = $pdo->prepare("SELECT COUNT(*) as totalModulos FROM lecciones");
    $stmt->execute();
    $totalModulos = $stmt->fetch(PDO::FETCH_ASSOC)['totalModulos'];

    // --------------------------
    // 4. Últimas 5 fechas distintas de actividad de usuario
    // --------------------------
    $stmt = $pdo->prepare("
        SELECT DISTINCT DATE(fecha_ultima_actividad) as fecha
        FROM progreso
        WHERE id_usuario IS NOT NULL AND id_usuario != 0
        ORDER BY fecha_ultima_actividad DESC
        LIMIT 5
    ");
    $stmt->execute();
    $ultimos = $stmt->fetchAll(PDO::FETCH_COLUMN); // Devuelve sólo las fechas en un array plano

    // --------------------------
    // 5. Respuesta final en JSON
    // --------------------------
    echo json_encode([
        "totalUsuarios" => intval($totalUsuarios),       // Número total de usuarios únicos
        "camareros" => intval($camareros),                // Número de módulos para camareros
        "recepcionistas" => intval($recepcionistas),      // Número de módulos para recepcionistas
        "totalModulos" => intval($totalModulos),          // Total de lecciones
        "ultimosLogins" => $ultimos                       // Últimas 5 fechas de login
    ]);
} catch (Exception $e) {
    // Si ocurre un error, devuelve un mensaje de error en JSON
    echo json_encode(["error" => $e->getMessage()]);
}
