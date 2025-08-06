<?php

//// Verifica si la solicitud es de tipo OPTIONS (preflight CORS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Permitir solicitudes desde cualquier origen
    header("Access-Control-Allow-Origin: *");
    // Permitir ciertos encabezados en la solicitud
    header("Access-Control-Allow-Headers: Content-Type");
    // Permitir los métodos HTTP especificados
    header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
    // Permitir el uso de credenciales (como cookies o headers de autenticación)
    header("Access-Control-Allow-Credentials: true");
    // Especifica que la respuesta será en formato JSON
    header("Content-Type: application/json");
    http_response_code(200);
    exit();
}

//conexión a BD
include "conexion.php";

// Obtiene el parámetro 'leccion' de la URL (GET), y lo convierte a entero.
// Si no se proporciona, se asigna el valor por defecto de 1.
$leccion = isset($_GET['leccion']) ? intval($_GET['leccion']) : 1;

try {
    //// Prepara una consulta SQL para obtener ejercicios de la lección especificada
    $stmt = $pdo->prepare("SELECT id_ejercicio, tipo, contenido,respuesta_correcta FROM ejercicios WHERE id_leccion = ?");
    // Ejecuta la consulta con el ID de la lección como parámetro
    $stmt->execute([$leccion]);

    // Obtiene todos los resultados como un array asociativo
    $resultados = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Devuelve los resultados como JSON
    echo json_encode($resultados);
} catch (Exception $e) {
    // Si ocurre un error, devuelve un JSON con el mensaje de error
    echo json_encode(["error" => $e->getMessage()]);
}
