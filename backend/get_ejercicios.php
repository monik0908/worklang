<?php
// Permitir solicitudes desde cualquier origen (CORS)
header("Access-Control-Allow-Origin: *");

// Permitir los métodos HTTP GET, POST y OPTIONS
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

// Permitir el encabezado Content-Type en las solicitudes
header("Access-Control-Allow-Headers: Content-Type");

// Especificar que las respuestas serán en formato JSON
header('Content-Type: application/json');

// Manejo de solicitud OPTIONS (preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Responder con 200 OK y salir sin procesar más
    http_response_code(200);
    exit();
}

// Incluir archivo que establece la conexión a la base de datos ($pdo)
include "conexion.php";

// ---------------------------------------------
// Entrada: se espera un JSON con 'id_leccion' y 'tipo'
// ---------------------------------------------

// Leer y decodificar el cuerpo JSON de la solicitud
$input = json_decode(file_get_contents("php://input"), true);

// Guardar temporalmente los datos de entrada para depuración
file_put_contents("debug_input.log", print_r($input, true));

// Asignar variables desde el JSON recibido. Si faltan, se asigna null o string vacío
$id_leccion = isset($input['id_leccion']) ? $input['id_leccion'] : null;
$tipo = isset($input['tipo']) ? $input['tipo'] : '';

// Verificar que los parámetros requeridos existen
if (!$id_leccion || !$tipo) {
    echo json_encode(["error" => "Faltan parámetros 'id_leccion' o 'tipo'"]);
    exit;
}

try {
    // -----------------------------------------------------
    // Consulta los ejercicios según id_leccion y tipo
    // -----------------------------------------------------
    
    // Si hay tipo especificado, se filtra también por tipo
    if ($tipo) {
        $stmt = $pdo->prepare("SELECT * FROM ejercicios WHERE id_leccion = ? AND tipo = ? ORDER BY id_ejercicio ASC");
        $stmt->execute([$id_leccion, $tipo]);
    } else {
        // Si no se envía tipo, se buscan todos los ejercicios de la lección
        $stmt = $pdo->prepare("SELECT * FROM ejercicios WHERE id_leccion = ? ORDER BY id_ejercicio ASC");
        $stmt->execute([$id_leccion]);
    }

    // Obtener los ejercicios encontrados en un arreglo asociativo
    $ejercicios = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // -----------------------------------------------------
    // Si un ejercicio es de tipo 'multiple', se consultan sus opciones
    // -----------------------------------------------------
    foreach ($ejercicios as &$ejercicio) {
        if ($ejercicio['tipo'] === 'multiple') {
            // Consulta las opciones del ejercicio de tipo múltiple
            $stmtOpciones = $pdo->prepare("SELECT id_opcion, texto_opcion, es_correcta FROM opciones_ejercicio WHERE id_ejercicio = ?");
            $stmtOpciones->execute([$ejercicio['id_ejercicio']]);
            // Añade las opciones al ejercicio
            $ejercicio['opciones'] = $stmtOpciones->fetchAll(PDO::FETCH_ASSOC);
        }
    }

    // Devolver la lista de ejercicios (con sus opciones si aplica) en formato JSON
    echo json_encode($ejercicios);
    exit;

} catch (PDOException $e) {
    // En caso de error en la base de datos, se devuelve un mensaje de error en JSON
    echo json_encode(["error" => "Error al consultar la base de datos: " . $e->getMessage()]);
    exit;
}
