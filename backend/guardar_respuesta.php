<?php
// Permitir solicitudes desde cualquier origen
header("Access-Control-Allow-Origin: *");

// Permitir métodos POST y OPTIONS
header("Access-Control-Allow-Methods: POST, OPTIONS");

// Permitir el encabezado Content-Type en las solicitudes
header("Access-Control-Allow-Headers: Content-Type");

// Definir tipo de contenido de la respuesta como JSON
header("Content-Type: application/json");

// Manejar solicitud OPTIONS (preflight de CORS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200); // Respuesta 200 OK
    exit(); // Termina ejecución
}

// Incluir archivo de conexión a base de datos
include "conexion.php";

// Leer y decodificar el JSON recibido del cuerpo de la solicitud
$input = json_decode(file_get_contents("php://input"), true);

// Obtener variables del input, con valores por defecto si no existen
$id_usuario = $input['id_usuario'] ?? null;
$id_ejercicio = $input['id_ejercicio'] ?? null;
$respuesta_usuario = trim($input['respuesta_usuario'] ?? '');

// Validar que se enviaron todos los datos necesarios
if (!$id_usuario || !$id_ejercicio || $respuesta_usuario === '') {
    echo json_encode(["error" => "Faltan datos obligatorios."]);
    exit;
}

try {
    // -------------------------------
    // Obtener datos del ejercicio
    // -------------------------------
    $stmt = $pdo->prepare("SELECT tipo, respuesta_correcta, id_leccion FROM ejercicios WHERE id_ejercicio = ?");
    $stmt->execute([$id_ejercicio]);
    $ejercicio = $stmt->fetch(PDO::FETCH_ASSOC);

    // Si no se encuentra el ejercicio, se devuelve error
    if (!$ejercicio) {
        echo json_encode(["error" => "Ejercicio no encontrado."]);
        exit;
    }

    $tipo = $ejercicio['tipo'];
    $respuesta_correcta = trim($ejercicio['respuesta_correcta']);
    $id_leccion = $ejercicio['id_leccion'];
    $es_correcta = 0; // Inicialmente incorrecta

    // -------------------------------
    // Evaluar si la respuesta es correcta
    // -------------------------------
    if ($tipo === 'multiple') {
        // Buscar si la opción marcada por el usuario es la correcta
        $stmt = $pdo->prepare("SELECT es_correcta FROM opciones_ejercicio WHERE id_ejercicio = ? AND texto_opcion = ?");
        $stmt->execute([$id_ejercicio, $respuesta_usuario]);
        $opcion = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($opcion && $opcion['es_correcta']) {
            $es_correcta = 1;
        }
    } else {
        // Comparación de texto plano (sin distinguir mayúsculas)
        if (strcasecmp($respuesta_usuario, $respuesta_correcta) === 0) {
            $es_correcta = 1;
        }
    }

    // -------------------------------
    // Guardar respuesta en la tabla
    // -------------------------------
    $stmt = $pdo->prepare("INSERT INTO respuestas (id_usuario, id_ejercicio, respuesta_usuario, es_correcta) VALUES (?, ?, ?, ?)");
    $stmt->execute([$id_usuario, $id_ejercicio, $respuesta_usuario, $es_correcta]);

    // -------------------------------
    // ACTUALIZAR PROGRESO
    // -------------------------------

    // 1. Total de ejercicios en esta lección
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM ejercicios WHERE id_leccion = ?");
    $stmt->execute([$id_leccion]);
    $total = (int)$stmt->fetchColumn();

    // 2. Total de ejercicios respondidos por este usuario en esta lección
    $stmt = $pdo->prepare("
        SELECT COUNT(DISTINCT r.id_ejercicio) 
        FROM respuestas r
        INNER JOIN ejercicios e ON r.id_ejercicio = e.id_ejercicio
        WHERE r.id_usuario = ? AND e.id_leccion = ?
    ");
    $stmt->execute([$id_usuario, $id_leccion]);
    $respondidos = (int)$stmt->fetchColumn();

    // 3. Calcular el porcentaje general completado
    $porcentaje = round(($respondidos / $total) * 100, 2);
    $tipo_progreso = $tipo;

    // Total ejercicios del mismo tipo en la lección
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM ejercicios WHERE id_leccion = ? AND tipo = ?");
    $stmt->execute([$id_leccion, $tipo_progreso]);
    $total = (int)$stmt->fetchColumn();

    // Total respondidos por usuario de ese tipo
    $stmt = $pdo->prepare("
        SELECT COUNT(DISTINCT r.id_ejercicio)
        FROM respuestas r
        INNER JOIN ejercicios e ON r.id_ejercicio = e.id_ejercicio
        WHERE r.id_usuario = ? AND e.id_leccion = ? AND e.tipo = ?
    ");
    $stmt->execute([$id_usuario, $id_leccion, $tipo_progreso]);
    $respondidos = (int)$stmt->fetchColumn();

    // Calcular porcentaje completado por tipo de ejercicio
    $porcentaje = ($total > 0) ? round(($respondidos / $total) * 100, 2) : 0;

    // 4. Insertar o actualizar progreso del usuario
    $stmt = $pdo->prepare("SELECT id_progreso FROM progreso WHERE id_usuario = ? AND id_leccion = ? AND tipo = ?");
    $stmt->execute([$id_usuario, $id_leccion, $tipo_progreso]);
    $existe = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($existe) {
        // Si ya existe el progreso, se actualiza
        $stmt = $pdo->prepare("UPDATE progreso SET porcentaje_completado = ?, fecha_ultima_actividad = NOW() WHERE id_progreso = ?");
        $stmt->execute([$porcentaje, $existe['id_progreso']]);
    } else {
        // Si no existe, se inserta uno nuevo
        $stmt = $pdo->prepare("INSERT INTO progreso (id_usuario, id_leccion, tipo, porcentaje_completado, fecha_ultima_actividad) VALUES (?, ?, ?, ?, NOW())");
        $stmt->execute([$id_usuario, $id_leccion, $tipo_progreso, $porcentaje]);
    }

    // Responder con éxito, indicando si fue correcta y el progreso actual
    echo json_encode(["success" => true, "es_correcta" => $es_correcta, "progreso" => $porcentaje]);
    exit;

} catch (PDOException $e) {
    // Capturar errores de la base de datos
    echo json_encode(["error" => "Error al guardar respuesta o actualizar progreso: " . $e->getMessage()]);
    exit;
}
