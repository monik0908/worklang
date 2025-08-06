<?php
// Habilita CORS (Cross-Origin Resource Sharing) para solicitudes OPTIONS antes de cualquier salida
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Permite solicitudes desde cualquier origen
    header("Access-Control-Allow-Origin: *");
    // Permite el encabezado Content-Type
    header("Access-Control-Allow-Headers: Content-Type");
    // Permite métodos POST, GET y OPTIONS
    header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
    // Permite envío de cookies o credenciales
    header("Access-Control-Allow-Credentials: true");
    // Respuesta exitosa para preflight
    http_response_code(200);
    exit();
}

// Permite solicitudes desde cualquier origen (CORS) para los métodos siguientes
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Credentials: true");

// Define que la respuesta será en formato JSON
header('Content-Type: application/json');

// Incluye el archivo de conexión a la base de datos usando PDO
require_once 'conexion.php';

// Lee los datos JSON enviados en el cuerpo de la solicitud HTTP
$data = json_decode(file_get_contents("php://input"), true);

// Extrae los campos 'nombre', 'email' y 'contraseña' del JSON recibido
$nombre = $data['nombre'] ?? '';
$email = $data['email'] ?? '';
$password = $data['contraseña'] ?? '';

// Valida que los campos obligatorios no estén vacíos
if (empty($nombre) || empty($email) || empty($password)) {
    echo json_encode(["error" => "Todos los campos son obligatorios"]);
    exit;
}

// Valida que el formato del email sea correcto
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["error" => "El email no tiene un formato válido"]);
    exit;
}

try {
    // Verifica si ya existe un usuario con el mismo email o nombre
    $stmt = $pdo->prepare("SELECT * FROM usuarios WHERE email = ? OR nombre = ?");
    $stmt->execute([$email, $nombre]);

    // Si existe, devuelve error para evitar duplicados
    if ($stmt->rowCount() > 0) {
        echo json_encode(["error" => "El usuario o email ya están registrados"]);
        exit;
    }

    // Encripta la contraseña con hash seguro
    $hash = password_hash($password, PASSWORD_DEFAULT);

    // Inserta el nuevo usuario en la tabla 'usuarios' con rol 'usuario'
    $stmt = $pdo->prepare("INSERT INTO usuarios (nombre, email, contraseña, rol) VALUES (?, ?, ?, 'usuario')");
    $stmt->execute([$nombre, $email, $hash]);

    // Devuelve mensaje de éxito
    echo json_encode(["mensaje" => "Registro exitoso"]);
} catch (PDOException $e) {
    // Manejo específico para error de duplicado (código 1062)
    if ($e->errorInfo[1] == 1062) {
        echo json_encode(["error" => "El nombre o el email ya están registrados"]);
    } else {
        // Para otros errores, devuelve error 500 y mensaje detallado
        http_response_code(500);
        echo json_encode(["error" => "Error de servidor: " . $e->getMessage()]);
    }
}
