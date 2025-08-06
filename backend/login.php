<?php
// Maneja solicitud OPTIONS para CORS (preflight)
// Esto debe ejecutarse antes de cualquier salida
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Permite solicitudes desde cualquier origen
    header("Access-Control-Allow-Origin: *");
    // Permite que el cliente envíe el encabezado Content-Type
    header("Access-Control-Allow-Headers: Content-Type");
    // Métodos HTTP permitidos para esta ruta
    header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
    // Permite que las credenciales se envíen en la solicitud
    header("Access-Control-Allow-Credentials: true");
    // Respuesta exitosa para el preflight
    http_response_code(200);
    exit(); // Termina la ejecución aquí para las solicitudes OPTIONS
}

// Headers para respuestas CORS y JSON
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Credentials: true");

// Indica que la respuesta será en formato JSON
header('Content-Type: application/json');

// Incluir archivo de conexión a base de datos PDO
require_once 'conexion.php';

// Obtener datos JSON enviados desde frontend (body de la petición)
$data = json_decode(file_get_contents("php://input"), true);

// Extraer variables 'nombre' y 'contraseña' del JSON recibido
$nombre = $data['nombre'] ?? '';
$contraseña = $data['contraseña'] ?? '';

// Validar que se hayan enviado los datos obligatorios
if (empty($nombre) || empty($contraseña)) {
    // Si falta alguno, devolver error JSON y terminar
    echo json_encode(["error" => "Campos requeridos"]);
    exit;
}

try {
    // Preparar consulta para buscar usuario por nombre
    $stmt = $pdo->prepare("SELECT * FROM usuarios WHERE nombre = ?");
    $stmt->execute([$nombre]);
    $usuario = $stmt->fetch();

    // Verificar que usuario exista y contraseña sea correcta usando password_verify
    if ($usuario && password_verify($contraseña, $usuario['contraseña'])) {
        // Login exitoso: devolver info básica del usuario
        // Y generar un token aleatorio (puede usarse para sesión o autenticación)
        echo json_encode([
            "mensaje" => "Login exitoso",
            "nombre" => $usuario['nombre'],
            "id_usuario" => $usuario['id_usuario'],
            "rol" => $usuario['rol'],
            "token" => bin2hex(random_bytes(16)) // Token hexadecimal aleatorio
        ]);
    } else {
        // Si no coincide usuario o contraseña, enviar error 401 Unauthorized
        http_response_code(401);
        echo json_encode(["error" => "Nombre o contraseña incorrectos"]);
    }
} catch (PDOException $e) {
    // En caso de error de base de datos, devolver error 500 con mensaje
    http_response_code(500);
    echo json_encode(["error" => "Error de servidor: " . $e->getMessage()]);
}
