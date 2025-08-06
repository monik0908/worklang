<?php
// Permitir solicitudes desde cualquier origen (CORS)
header("Access-Control-Allow-Origin: *");
// Indicar que la respuesta será JSON
header("Content-Type: application/json");

include "conexion.php";

try {
    // Consulta SQL que une las tablas 'progreso', 'usuarios' y 'lecciones'
    // - Selecciona el nombre del usuario (u.nombre)
    // - El título de la lección como 'modulo' (l.titulo)
    // - El promedio redondeado del porcentaje completado por cada usuario y lección (AVG y ROUND)
    // Agrupa los resultados por usuario y lección para calcular el promedio por combinación
    // Ordena los resultados alfabéticamente por nombre de usuario y título del módulo
   
    $stmt = $pdo->query("
        SELECT u.nombre, l.titulo AS modulo, 
               ROUND(AVG(p.porcentaje_completado), 0) AS progreso
        FROM progreso p
        JOIN usuarios u ON p.id_usuario = u.id_usuario
        JOIN lecciones l ON p.id_leccion = l.id_leccion
        GROUP BY u.id_usuario, l.id_leccion
        ORDER BY u.nombre, l.titulo
    ");

     // Obtener todos los resultados en un arreglo asociativo
    $resultados = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($resultados);
} catch (PDOException $e) {
    echo json_encode(["error" => "Error en la base de datos: " . $e->getMessage()]);
} 