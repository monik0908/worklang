<?php
// Permitir CORS desde cualquier origen
header("Access-Control-Allow-Origin: *");
// Permitir los métodos HTTP que usas
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
// Permitir los headers que envías (Content-Type, Authorization, etc)
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Si la petición es OPTIONS, sólo responde 200 OK y termina
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

//Establece que la respuesta tendrá el tipo de contenido application/json
header("Content-Type: application/json");

//conexión a base de datos
include "conexion.php";

try {
    //Se obtiene el cuerpo de la solicitud HTTP, se espera que sea un JSON.
    $json = file_get_contents('php://input');
    //se JSON se decodifica a un arreglo asociativo
    $data = json_decode($json, true);

    //Se verifica que los campos id_usuario, nombre, email y rol estén presentes
    if (!isset($data['id_usuario'], $data['nombre'], $data['email'], $data['rol'])) {
        throw new Exception("Faltan datos necesarios");
    }

    //Asigna los valores del JSON a variables individuales
    $id = $data['id_usuario'];
    $nombre = $data['nombre'];
    $email = $data['email'];
    $rol = $data['rol'];

    //Prepara una consulta SQL segura (evitando inyecciones SQL)
    $stmt = $pdo->prepare("UPDATE usuarios SET nombre = ?, email = ?, rol = ? WHERE id_usuario = ?");
    $stmt->execute([$nombre, $email, $rol, $id]);

    echo json_encode(["status" => "success", "message" => "Usuario actualizado"]);
    //Manejo de errores
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
