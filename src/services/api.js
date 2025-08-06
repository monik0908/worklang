import axios from 'axios';

// Define la URL base de la API usando la variable de entorno VITE_API_BASE_URL
const API_URL = `${import.meta.env.VITE_API_BASE_URL}`; 

// Función para login: envía nombre y contraseña a login.php con método POST
export const login = (nombre, contraseña) =>
  axios.post(`${API_URL}/login.php`, { nombre, contraseña });

// Función para registro: envía nombre, email y contraseña a register.php con método POST
export const register = (nombre, email, contraseña) =>
  axios.post(`${API_URL}/register.php`, { nombre, email, contraseña });

// Función para obtener progreso: realiza una petición GET a progreso.php con parámetros id_usuario e id_leccion
export const getProgreso = (id_usuario, id_leccion) => {
  return axios.get(`${API_URL}/progreso.php`, {
    params: { id_usuario, id_leccion }
  });
};

// Función para actualizar progreso: envía id_usuario, id_leccion y porcentaje_completado a progreso.php con POST
export const updateProgreso = (id_usuario, id_leccion, porcentaje_completado) => {
  return axios.post(`${API_URL}/progreso.php`, {
    id_usuario,
    id_leccion,
    porcentaje_completado
  });
};

// Función para obtener ejercicios: envía id_leccion y tipo a get_ejercicios.php con POST, especificando JSON en headers
export const getEjercicio = (id_leccion, tipo) => {
  return axios.post(`${API_URL}/get_ejercicios.php`, {
    id_leccion,
    tipo
  }, {
    headers: {
      'Content-Type': 'application/json'
    }
  });
};
