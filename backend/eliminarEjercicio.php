<?php
// Permite solicitudes desde cualquier origen (CORS)
header("Access-Control-Allow-Origin: *");

// Permite únicamente los métodos POST y OPTIONS
header("Access-Control-Allow-Methods: POST, OPTIONS");

// Permite encabezados personalizados como Content-Type
header("Access-Control-Allow-Headers: Content-Type");

// Indica que las respuestas serán en formato JSON
header("Content-Type: application/json");

// Manejo de preflight (solicitudes OPTIONS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Responde con código 200 OK y finaliza la ejecución
    http_response_code(200);
    exit();
}

// Incluye el archivo que establece la conexión a la base de datos ($pdo)
include "conexion.php";

try {
    // Obtiene el cuerpo de la solicitud (esperando JSON) y lo convierte en un array asociativo
    $data = json_decode(file_get_contents("php://input"), true);

    // Verifica que se haya recibido el campo 'id'
    if (!isset($data['id'])) {
        throw new Exception("Falta el ID del ejercicio");
    }

    // Prepara una consulta SQL para eliminar un ejercicio por su ID
    $stmt = $pdo->prepare("DELETE FROM ejercicios WHERE id_ejercicio = ?");

    // Ejecuta la consulta pasando el ID del ejercicio como parámetro
    $stmt->execute([$data['id']]);

    // Devuelve una respuesta JSON indicando éxito
    echo json_encode(["status" => "success", "message" => "Ejercicio eliminado"]);
} catch (Exception $e) {
    // Si ocurre un error, responde con código 400 y mensaje de error en JSON
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
