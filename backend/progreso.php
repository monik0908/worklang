<?php
// Permite solicitudes desde cualquier origen (CORS)
header("Access-Control-Allow-Origin: *");
// Métodos HTTP permitidos para esta ruta
header("Access-Control-Allow-Methods: POST, OPTIONS");
// Encabezados permitidos para la solicitud
header("Access-Control-Allow-Headers: Content-Type");
// Indica que la respuesta será en formato JSON
header("Content-Type: application/json");

// Maneja solicitudes preflight OPTIONS, responde 200 OK y termina
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Incluir archivo de conexión a la base de datos (PDO)
include "conexion.php";

// Obtener datos JSON enviados en el cuerpo de la solicitud
$data = json_decode(file_get_contents("php://input"), true);

// Extraer datos enviados: id_usuario, id_leccion, tipo y porcentaje_completado
// Asignar null si no están definidos
$id_usuario = $data['id_usuario'] ?? null;
$id_leccion = $data['id_leccion'] ?? null;
$tipo = $data['tipo'] ?? null;
$porcentaje_completado = $data['porcentaje_completado'] ?? null;

// Validar que se recibieron los datos obligatorios id_usuario e id_leccion
if (!$id_usuario || !$id_leccion) {
    // Enviar error JSON si faltan datos necesarios y terminar ejecución
    echo json_encode(["error" => "Faltan datos necesarios"]);
    exit();
}

try {
    // Preparar consulta para obtener el progreso del usuario en una lección
    $stmt = $pdo->prepare("SELECT tipo, porcentaje_completado FROM progreso WHERE id_usuario = ? AND id_leccion = ?");
    $stmt->execute([$id_usuario, $id_leccion]);

    // Obtener todos los registros de progreso para ese usuario y lección
    $progresos = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Construir un arreglo resultado donde la clave es el tipo de progreso
    // y el valor es el porcentaje completado correspondiente
    $resultado = [];
    foreach ($progresos as $p) {
        $resultado[$p['tipo']] = $p['porcentaje_completado'];
    }

    // Enviar como JSON el arreglo con los porcentajes de progreso por tipo
    echo json_encode($resultado);
    exit;
} catch (PDOException $e) {
    // En caso de error con la base de datos, enviar error JSON con mensaje
    echo json_encode(["error" => "Error en la base de datos: " . $e->getMessage()]);
    exit;
}
