-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1:3306
-- Tiempo de generación: 09-06-2025 a las 04:33:52
-- Versión del servidor: 8.3.0
-- Versión de PHP: 8.2.18

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `worklang`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ejercicios`
--

DROP TABLE IF EXISTS `ejercicios`;
CREATE TABLE IF NOT EXISTS `ejercicios` (
  `id_ejercicio` int NOT NULL AUTO_INCREMENT,
  `id_leccion` int DEFAULT NULL,
  `tipo` enum('multiple','rellenar','emparejar','test','ordenar','seleccionar','audio') CHARACTER SET utf8mb4 COLLATE utf8_general_ci DEFAULT NULL,
  `contenido` text,
  `respuesta_correcta` text,
  PRIMARY KEY (`id_ejercicio`),
  KEY `id_leccion` (`id_leccion`)
) ENGINE=MyISAM AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8_general_ci;

--
-- Volcado de datos para la tabla `ejercicios`
--

INSERT INTO `ejercicios` (`id_ejercicio`, `id_leccion`, `tipo`, `contenido`, `respuesta_correcta`) VALUES
(1, 1, 'multiple', '¿Cuál de estas frases es un saludo apropiado para un cliente?', NULL),
(2, 1, 'multiple', '¿Cómo dirías “Bienvenido” en inglés?', NULL),
(3, 1, 'multiple', '¿Cuál es una forma cortés de preguntar cómo está alguien?', NULL),
(4, 1, 'multiple', '¿Cuál de estas opciones es un saludo formal en inglés?', NULL),
(5, 1, 'ordenar', 'Ordena las palabras para formar un saludo: \"you? / how / help / I / can\"', 'How can I help you?'),
(6, 1, 'ordenar', 'Ordena las palabras: \"welcome / restaurant / our / to\"', 'Welcome to our restaurant'),
(7, 2, 'rellenar', 'Completa la frase: ¿Estas listo para ordenar? \"[BLANK] you ready to order?\"', 'Are'),
(8, 2, 'rellenar', 'Completa la frase: ¿Qué le gustaría? \"What would you [BLANK]?\"', 'like'),
(9, 2, 'emparejar', 'Empareja la pregunta con la respuesta:\n1. Can I take your order?\n2. Would you like a drink?\n\nA. Yes, I’ll have a Coke.\nB. Yes, I’m ready.', '1-B,2-A'),
(10, 3, 'test', '“The chicken special is a vegetarian dish.”', 'False'),
(11, 3, 'test', '“Our pasta is made fresh every day.”', 'True'),
(12, 3, 'ordenar', 'Ordena: \"recommend / highly / the steak / I\"', 'I highly recommend the steak'),
(13, 4, 'multiple', '¿Cuál es una respuesta adecuada si el cliente pregunta por ingredientes?', 'It contains tomatoes and cheese.'),
(14, 4, 'multiple', 'Completa la palabra correcta: “The soup _____ hot.”', NULL),
(15, 5, 'audio', '\"Would you like to pay with card or cash?\"', 'Card'),
(16, 5, 'ordenar', 'Ordena la frase: \"a / Have / nice / day\"', 'Have a nice day'),
(17, 2, 'emparejar', 'Empareja la pregunta con la respuesta:\n1. Are you ready to order?\n2. What would you like to start with?\n\nA. Yes, I’ll have the soup.\nB. Yes, I’m ready to order.', '1-B,2-A'),
(18, 2, 'emparejar', 'Empareja la pregunta con la respuesta:\n1. Would you like anything else?\n2. How do you want your steak cooked?\n\nA. Medium rare, please.\nB. Just the check, please.', '1-B,2-A'),
(19, 4, 'seleccionar', '{\"oracion\":\"Can I see the ___ menu, please?\", \"opciones\":[\"dessert\",\"desert\",\"design\",\"desk\"]}', 'dessert'),
(20, 4, 'seleccionar', '{\"oracion\":\"Yes, we do have a table available ___ two people.\", \"opciones\":[\"for\",\"four\",\"from\",\"form\"]}', 'for'),
(21, 4, 'seleccionar', '{\"oracion\":\"Would you like to start with a ___?\", \"opciones\":[\"starter\",\"startering\",\"start\",\"staring\"]}', 'starter'),
(22, 5, 'ordenar', 'Ordena la frase: \"the / check, / please / Just\"', 'Just the check, please'),
(23, 5, 'ordenar', 'Ordena la frase: \"We / hope / to / see / you / again\"', 'We hope to see you again'),
(24, 5, 'ordenar', 'Ordena la frase: \"Thank / for / your / visit / you\"', 'Thank you for your visit');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `lecciones`
--

DROP TABLE IF EXISTS `lecciones`;
CREATE TABLE IF NOT EXISTS `lecciones` (
  `id_leccion` int NOT NULL AUTO_INCREMENT,
  `titulo` varchar(100) DEFAULT NULL,
  `descripcion` text,
  `categoria` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id_leccion`)
) ENGINE=MyISAM AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8_general_ci;

--
-- Volcado de datos para la tabla `lecciones`
--

INSERT INTO `lecciones` (`id_leccion`, `titulo`, `descripcion`, `categoria`) VALUES
(1, 'Módulo 1: Saludos al cliente', 'Aprende cómo saludar y dar la bienvenida a los clientes en un restaurante.', 'camarero'),
(2, 'Módulo 2: Tomar la orden', 'Familiarízate con preguntas y frases comunes para tomar pedidos de forma clara y amable.', 'camarero'),
(3, 'Módulo 3: Recomendar platos ', 'Practica cómo sugerir y describir platos del menú para ayudar a los clientes a decidir', 'camarero'),
(4, 'Módulo 4: Responder dudas de clientes  ', 'Desarrolla habilidades para aclarar preguntas frecuentes y resolver inquietudes rápidamente.', 'camarero'),
(5, 'Módulo 5: Recibir el pago y despedida', 'Domina las frases para gestionar el pago y despedirte con cortesía y profesionalismo', 'camarero'),
(6, 'Módulo 1: Dar la bienvenida al huésped', 'Aprende a saludar y recibir a los huéspedes con cortesía y profesionalismo', 'Recepcionista'),
(7, 'Módulo 2: Verificar reserva', 'Practica cómo confirmar detalles de la reserva y solicitar información necesaria', 'Recepcionista'),
(8, 'Módulo 3: Explicar servicios del hotel ', 'Familiarízate con frases para informar sobre las comodidades y servicios disponibles.', 'Recepcionista'),
(9, 'Módulo 4: Resolver quejas o problemas ', 'Desarrolla habilidades para atender y solucionar inconvenientes de los huéspedes con empatía.', 'Recepcionista'),
(10, 'Módulo 5: Proceso de checkout ', 'Domina el vocabulario y las expresiones para facilitar una salida rápida y amable del huésped.', 'Recepcionista');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `opciones_ejercicio`
--

DROP TABLE IF EXISTS `opciones_ejercicio`;
CREATE TABLE IF NOT EXISTS `opciones_ejercicio` (
  `id_opcion` int NOT NULL AUTO_INCREMENT,
  `id_ejercicio` int NOT NULL,
  `texto_opcion` text,
  `es_correcta` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id_opcion`),
  KEY `id_ejercicio` (`id_ejercicio`)
) ENGINE=MyISAM AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8_general_ci;

--
-- Volcado de datos para la tabla `opciones_ejercicio`
--

INSERT INTO `opciones_ejercicio` (`id_opcion`, `id_ejercicio`, `texto_opcion`, `es_correcta`) VALUES
(1, 5, 'Knife', 0),
(2, 5, 'Card', 1),
(3, 5, 'Table', 0),
(4, 5, 'Drink', 0),
(5, 1, 'What do you want?', 0),
(6, 1, 'Hello, how can I help you?', 1),
(7, 1, 'Move quickly.', 0),
(8, 1, 'Why are you here?', 0),
(9, 2, 'Goodbye', 0),
(10, 2, 'Welcome', 1),
(11, 2, 'Thank you', 0),
(12, 2, 'Sorry', 0),
(13, 3, 'Where are you going?', 0),
(14, 3, 'How are you?', 1),
(15, 3, 'Come in.', 0),
(16, 3, 'Who are you?', 0),
(17, 4, 'Hi! What’s up?', 0),
(18, 4, 'Good evening, welcome to our restaurant', 1),
(19, 4, 'Yo, what do you want to eat?', 0),
(20, 4, 'Hey there!', 0),
(21, 13, 'I don’t know.', 0),
(22, 13, 'It contains tomatoes and cheese.', 1),
(23, 13, 'Why are you asking?', 0),
(24, 13, 'It’s none of your business.', 0),
(25, 14, 'am', 0),
(26, 14, 'is', 1),
(27, 14, 'are', 0),
(28, 14, 'you', 0);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `progreso`
--

DROP TABLE IF EXISTS `progreso`;
CREATE TABLE IF NOT EXISTS `progreso` (
  `id_progreso` int NOT NULL AUTO_INCREMENT,
  `id_usuario` int DEFAULT NULL,
  `id_leccion` int DEFAULT NULL,
  `tipo` enum('multiple','rellenar','emparejar','test','ordenar','seleccionar','audio') DEFAULT NULL,
  `porcentaje_completado` decimal(5,2) DEFAULT NULL,
  `fecha_ultima_actividad` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_progreso`),
  KEY `id_usuario` (`id_usuario`),
  KEY `id_leccion` (`id_leccion`),
  KEY `tipo` (`tipo`)
) ENGINE=MyISAM AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8_general_ci;

--
-- Volcado de datos para la tabla `progreso`
--

INSERT INTO `progreso` (`id_progreso`, `id_usuario`, `id_leccion`, `tipo`, `porcentaje_completado`, `fecha_ultima_actividad`) VALUES
(26, 10, 2, 'rellenar', 100.00, '2025-06-06 12:00:32'),
(25, 10, 1, 'ordenar', 100.00, '2025-06-06 11:53:56'),
(3, 3, 2, 'ordenar', 100.00, '2025-05-02 00:00:00'),
(4, 4, 1, 'multiple', 100.00, '2025-06-03 16:47:58'),
(5, 4, 1, 'ordenar', 100.00, '2025-06-05 09:44:11'),
(6, 4, 2, 'rellenar', 100.00, '2025-05-31 12:41:24'),
(8, 4, 2, 'emparejar', 100.00, '2025-05-31 11:58:09'),
(9, 4, 3, 'test', 100.00, '2025-05-31 12:36:48'),
(10, 4, 3, 'ordenar', 100.00, '2025-06-06 09:34:45'),
(11, 4, 4, 'multiple', 100.00, '2025-05-31 13:48:03'),
(12, 4, 4, 'seleccionar', 100.00, '2025-05-31 14:07:29'),
(13, 4, 5, 'ordenar', 100.00, '2025-06-03 15:46:03'),
(14, 4, 5, 'audio', 100.00, '2025-06-03 15:45:19'),
(24, 10, 1, 'multiple', 100.00, '2025-06-06 11:53:16'),
(23, 11, 2, 'rellenar', 100.00, '2025-06-06 11:37:09'),
(22, 11, 2, 'emparejar', 33.33, '2025-06-06 10:35:22'),
(21, 11, 1, 'ordenar', 100.00, '2025-06-06 09:36:26'),
(20, 11, 1, 'multiple', 100.00, '2025-06-06 09:36:01');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `respuestas`
--

DROP TABLE IF EXISTS `respuestas`;
CREATE TABLE IF NOT EXISTS `respuestas` (
  `id_respuesta` int NOT NULL AUTO_INCREMENT,
  `id_usuario` int DEFAULT NULL,
  `id_ejercicio` int DEFAULT NULL,
  `respuesta_usuario` text,
  `es_correcta` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`id_respuesta`),
  KEY `id_usuario` (`id_usuario`),
  KEY `id_ejercicio` (`id_ejercicio`)
) ENGINE=MyISAM AUTO_INCREMENT=265 DEFAULT CHARSET=utf8mb4 COLLATE=utf8_general_ci;

--
-- Volcado de datos para la tabla `respuestas`
--

INSERT INTO `respuestas` (`id_respuesta`, `id_usuario`, `id_ejercicio`, `respuesta_usuario`, `es_correcta`) VALUES
(1, 4, 1, 'Hello, how can I help you?', 1),
(2, 4, 2, 'Welcome', 1),
(3, 4, 3, 'How are you?', 1),
(4, 4, 4, 'Good evening, welcome to our restaurant', 1),
(5, 4, 5, 'how can I help you?', 1),
(6, 4, 6, 'welcome to our restaurant', 1),
(7, 4, 7, 'are', 1),
(8, 4, 8, 'like', 1),
(9, 4, 9, '1-B,2-A', 1),
(46, 4, 9, '1-B,2-A', 1),
(47, 4, 9, '1-B,2-A', 1),
(48, 4, 9, '1-B,2-A', 1),
(49, 4, 9, '1-B,2-A', 1),
(50, 4, 9, '1-B,2-A', 1),
(51, 4, 9, '1-B,2-A', 1),
(52, 4, 9, '1-B,2-A', 1),
(53, 4, 9, '1-B,2-A', 1),
(54, 4, 7, 'are', 1),
(55, 4, 7, 'are', 1),
(56, 4, 7, 'are', 1),
(57, 4, 8, 'like', 1),
(58, 4, 8, 'like', 1),
(59, 4, 9, '1-B,2-A', 1),
(60, 4, 9, '1-B,2-A', 1),
(61, 4, 17, '1-B,2-A', 1),
(62, 4, 17, '1-B,2-A', 1),
(63, 4, 18, '1-B,2-A', 1),
(64, 4, 18, '1-B,2-A', 1),
(65, 4, 9, '1-B,2-A', 1),
(66, 4, 17, '1-B,2-A', 1),
(67, 4, 17, '1-B,2-A', 1),
(68, 4, 18, '1-B,2-A', 1),
(69, 4, 18, '1-B,2-A', 1),
(70, 4, 10, 'false', 1),
(71, 4, 10, 'false', 1),
(72, 4, 11, 'true', 1),
(73, 4, 11, 'true', 1),
(74, 4, 12, 'I highly recommend the steak', 1),
(75, 4, 12, 'I highly recommend the steak', 1),
(76, 4, 13, 'It contains tomatoes and cheese.', 1),
(77, 4, 13, 'It contains tomatoes and cheese.', 1),
(78, 4, 7, 'are', 1),
(79, 4, 7, 'are', 1),
(80, 4, 8, 'like', 1),
(81, 4, 8, 'like', 1),
(82, 4, 1, 'Hello, how can I help you?', 1),
(83, 4, 1, 'Hello, how can I help you?', 1),
(84, 4, 2, 'Welcome', 1),
(85, 4, 2, 'Welcome', 1),
(86, 4, 3, 'How are you?', 1),
(87, 4, 3, 'How are you?', 1),
(88, 4, 4, 'Good evening, welcome to our restaurant', 1),
(89, 4, 4, 'Good evening, welcome to our restaurant', 1),
(90, 4, 1, 'Hello, how can I help you?', 1),
(91, 4, 1, 'Hello, how can I help you?', 1),
(92, 4, 2, 'Welcome', 1),
(93, 4, 2, 'Welcome', 1),
(94, 4, 3, 'How are you?', 1),
(95, 4, 3, 'How are you?', 1),
(96, 4, 4, 'Good evening, welcome to our restaurant', 1),
(97, 4, 4, 'Good evening, welcome to our restaurant', 1),
(98, 4, 13, 'It contains tomatoes and cheese.', 1),
(99, 4, 13, 'It contains tomatoes and cheese.', 1),
(100, 4, 13, 'It contains tomatoes and cheese.', 1),
(101, 4, 13, 'It contains tomatoes and cheese.', 1),
(102, 4, 14, 'is', 1),
(103, 4, 19, 'dessert', 1),
(104, 4, 19, 'dessert', 1),
(105, 4, 20, 'for', 1),
(106, 4, 20, 'for', 1),
(107, 4, 21, 'starter', 1),
(108, 4, 16, 'Have a nice day', 1),
(109, 4, 16, 'Have a nice day', 1),
(110, 4, 16, 'Have a nice day', 1),
(111, 4, 16, 'Have a nice day', 1),
(112, 4, 16, 'Have a nice day', 1),
(113, 4, 16, 'Have a nice day', 1),
(114, 4, 16, 'Have a nice day', 1),
(115, 4, 16, 'Have a nice day', 1),
(116, 4, 22, 'Just the check, please', 1),
(117, 4, 23, 'We hope to see you again', 1),
(118, 4, 23, 'We hope to see you again', 1),
(119, 4, 16, 'Have a nice day', 1),
(120, 4, 16, 'Have a nice day', 1),
(121, 4, 22, 'Just the check, please', 1),
(122, 4, 22, 'Just the check, please', 1),
(123, 4, 23, 'We hope to see you again', 1),
(124, 4, 23, 'We hope to see you again', 1),
(125, 4, 24, 'Thank you for your visit', 1),
(126, 4, 15, 'card', 1),
(127, 4, 15, 'card', 1),
(128, 4, 15, 'card', 1),
(129, 4, 15, 'card', 1),
(130, 5, 1, 'Hello, how can I help you?', 1),
(131, 5, 1, 'Hello, how can I help you?', 1),
(132, 5, 2, 'Welcome', 1),
(133, 5, 2, 'Welcome', 1),
(134, 5, 3, 'How are you?', 1),
(135, 5, 3, 'How are you?', 1),
(136, 5, 4, 'Good evening, welcome to our restaurant', 1),
(137, 5, 4, 'Good evening, welcome to our restaurant', 1),
(138, 4, 1, 'Hello, how can I help you?', 1),
(139, 4, 1, 'Hello, how can I help you?', 1),
(140, 4, 2, 'Welcome', 1),
(141, 4, 3, 'How are you?', 1),
(142, 4, 3, 'How are you?', 1),
(143, 4, 5, 'how can I help you?', 1),
(144, 4, 1, 'Hello, how can I help you?', 1),
(145, 4, 1, 'Hello, how can I help you?', 1),
(146, 4, 1, 'Hello, how can I help you?', 1),
(147, 4, 2, 'Welcome', 1),
(148, 4, 3, 'How are you?', 1),
(149, 4, 4, 'Good evening, welcome to our restaurant', 1),
(150, 4, 5, 'how can I help you?', 1),
(151, 4, 5, 'how can I help you?', 1),
(152, 4, 6, 'welcome to our restaurant', 1),
(153, 4, 15, 'card', 1),
(154, 4, 15, 'card', 1),
(155, 4, 16, 'Have a nice day', 1),
(156, 4, 16, 'Have a nice day', 1),
(157, 4, 22, 'Just the check, please', 1),
(158, 4, 23, 'We hope to see you again', 1),
(159, 4, 24, 'Thank you for your visit', 1),
(160, 5, 5, 'how can I help you?', 1),
(161, 5, 6, 'welcome to our restaurant', 1),
(162, 4, 1, 'Hello, how can I help you?', 1),
(163, 4, 1, 'Hello, how can I help you?', 1),
(164, 4, 1, 'Hello, how can I help you?', 1),
(165, 4, 1, 'Hello, how can I help you?', 1),
(166, 8, 1, 'Hello, how can I help you?', 1),
(167, 8, 1, 'Hello, how can I help you?', 1),
(168, 8, 2, 'Welcome', 1),
(169, 8, 2, 'Welcome', 1),
(170, 8, 3, 'How are you?', 1),
(171, 8, 3, 'How are you?', 1),
(172, 8, 4, 'Good evening, welcome to our restaurant', 1),
(173, 8, 4, 'Good evening, welcome to our restaurant', 1),
(174, 7, 1, 'Hello, how can I help you?', 1),
(175, 7, 2, 'Welcome', 1),
(176, 7, 3, 'How are you?', 1),
(177, 7, 4, 'Good evening, welcome to our restaurant', 1),
(178, 0, 1, 'Hello, how can I help you?', 1),
(179, 0, 2, 'Welcome', 1),
(180, 0, 3, 'How are you?', 1),
(181, 0, 4, 'Good evening, welcome to our restaurant', 1),
(182, 7, 1, 'Hello, how can I help you?', 1),
(183, 7, 1, 'Hello, how can I help you?', 1),
(184, 7, 2, 'Welcome', 1),
(185, 7, 2, 'Welcome', 1),
(186, 7, 3, 'How are you?', 1),
(187, 7, 3, 'How are you?', 1),
(188, 7, 4, 'Good evening, welcome to our restaurant', 1),
(189, 7, 4, 'Good evening, welcome to our restaurant', 1),
(190, 4, 5, 'how can I help you?', 1),
(191, 4, 6, 'welcome to our restaurant', 1),
(192, 4, 12, 'I highly recommend the steak', 1),
(193, 11, 1, 'Hello, how can I help you?', 1),
(194, 11, 1, 'Hello, how can I help you?', 1),
(195, 11, 2, 'Welcome', 1),
(196, 11, 2, 'Welcome', 1),
(197, 11, 3, 'How are you?', 1),
(198, 11, 3, 'How are you?', 1),
(199, 11, 4, 'Good evening, welcome to our restaurant', 1),
(200, 11, 4, 'Good evening, welcome to our restaurant', 1),
(201, 11, 5, 'how can I help you?', 1),
(202, 11, 5, 'how can I help you?', 1),
(203, 11, 6, 'welcome to our restaurant', 1),
(204, 11, 9, '1-B,2-A', 1),
(205, 11, 7, 'are', 1),
(206, 11, 7, 'are', 1),
(207, 11, 8, 'like', 1),
(208, 11, 8, 'like', 1),
(209, 11, 7, 'are', 1),
(210, 11, 7, 'are', 1),
(211, 11, 8, 'like', 1),
(212, 11, 8, 'like', 1),
(213, 11, 7, 'are', 1),
(214, 11, 7, 'are', 1),
(215, 11, 8, 'like', 1),
(216, 10, 1, 'Hello, how can I help you?', 1),
(217, 10, 1, 'Hello, how can I help you?', 1),
(218, 10, 2, 'Welcome', 1),
(219, 10, 2, 'Welcome', 1),
(220, 10, 3, 'How are you?', 1),
(221, 10, 3, 'How are you?', 1),
(222, 10, 4, 'Good evening, welcome to our restaurant', 1),
(223, 10, 4, 'Good evening, welcome to our restaurant', 1),
(224, 10, 5, 'how can I help you?', 1),
(225, 10, 6, 'welcome to our restaurant', 1),
(226, 10, 1, 'Hello, how can I help you?', 1),
(227, 10, 1, 'Hello, how can I help you?', 1),
(228, 10, 2, 'Welcome', 1),
(229, 10, 3, 'How are you?', 1),
(230, 10, 3, 'How are you?', 1),
(231, 10, 4, 'Good evening, welcome to our restaurant', 1),
(232, 10, 4, 'Good evening, welcome to our restaurant', 1),
(233, 10, 1, 'Hello, how can I help you?', 1),
(234, 10, 1, 'Hello, how can I help you?', 1),
(235, 10, 2, 'Welcome', 1),
(236, 10, 2, 'Welcome', 1),
(237, 10, 3, 'How are you?', 1),
(238, 10, 3, 'How are you?', 1),
(239, 10, 4, 'Good evening, welcome to our restaurant', 1),
(240, 10, 4, 'Good evening, welcome to our restaurant', 1),
(241, 10, 1, 'Hello, how can I help you?', 1),
(242, 10, 1, 'Hello, how can I help you?', 1),
(243, 10, 2, 'Welcome', 1),
(244, 10, 2, 'Welcome', 1),
(245, 10, 3, 'How are you?', 1),
(246, 10, 4, 'Good evening, welcome to our restaurant', 1),
(247, 10, 1, 'Hello, how can I help you?', 1),
(248, 10, 1, 'Hello, how can I help you?', 1),
(249, 10, 2, 'Welcome', 1),
(250, 10, 2, 'Welcome', 1),
(251, 10, 3, 'How are you?', 1),
(252, 10, 3, 'How are you?', 1),
(253, 10, 3, 'How are you?', 1),
(254, 10, 4, 'Good evening, welcome to our restaurant', 1),
(255, 10, 1, 'Hello, how can I help you?', 1),
(256, 10, 2, 'Welcome', 1),
(257, 10, 3, 'How are you?', 1),
(258, 10, 4, 'Good evening, welcome to our restaurant', 1),
(259, 10, 5, 'how can I help you?', 1),
(260, 10, 6, 'welcome to our restaurant', 1),
(261, 10, 7, 'are', 1),
(262, 10, 8, 'like', 1),
(263, 10, 7, 'are', 1),
(264, 10, 8, 'like', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
CREATE TABLE IF NOT EXISTS `usuarios` (
  `id_usuario` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `contraseña` varchar(255) DEFAULT NULL,
  `rol` enum('usuario','administrador') NOT NULL,
  PRIMARY KEY (`id_usuario`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `email_2` (`email`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=MyISAM AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8_general_ci;
--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id_usuario`, `nombre`, `email`, `contraseña`, `rol`) VALUES
(11, 'oscar', 'oscar@email.com', '$2y$10$JrYI7.ViRsMsZOtwONxXjuB9F5eDIA5ZUMt9OCCptypCYHjrWfSO2', 'usuario'),
(10, 'camilaCastro', 'camila@email.com', '$2y$10$6jAl.TILFv60OT3ChBySX.CZTdoNHbajbsS7EUrQMUxHbHwdrDCTm', 'usuario'),
(3, 'juan', 'juan@email.com', '$2y$10$It2ZUe/xVGh46/iRZ93h/uikRaqgh28A2gdxNy/sCH6DlS5qOCXjm', 'administrador'),
(4, 'monica', 'moni-k0908@hotmail.com', '$2y$10$jpTLzbe2MPJHGESQ8FgKNOZZbPxCW/UiJOHjWwOF1rLWWs/K7YVQm', 'usuario');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
