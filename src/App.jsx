import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
// Importa los componentes de encabezado para diferentes tipos de usuario
import Header from './components/Header'; // Header público (para Home)
import UserHeader from './components/UserHeader'; // Header usuario autenticado
// Importa las páginas principales de la aplicación
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Modulos from './pages/Modulos';
import Ejercicio from './pages/Ejercicio';
import Dashboard from './pages/Dashboard';
import ModuloDetalle from './pages/ModuloDetalle';
// Componente que protege rutas privadas, solo accesibles si el usuario está autenticado
import PrivateRoute from './components/PrivateRoute';
import Footer from './components/Footer';
// Importa páginas específicas y administrativas
import ContenidoCamarero from './pages/ContenidoCamarero';
import ModuloEnConstruccion from './pages/ModuloEnConstruccion';
import AdminDashboard from './admin/AdminDashboard';
import GestionUsuarios from './admin/GestionUsuarios';
import GestionEjercicios from './admin/GestionEjercicios';
import ControlProgreso from "./admin/ControlProgreso";
import QuienesSomos from "./pages/QuienesSomos";

function App() {
  // Hook para obtener la ubicación actual en el enrutador
  const location = useLocation();

  // Define si la página actual es pública (Home o QuienesSomos)
  const isPublicPage = location.pathname === '/' || location.pathname === '/quienesSomos';
  // Define si la página actual es de autenticación (login o register)
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    // Contenedor principal con diseño de columna flexible y altura mínima de la ventana
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {isPublicPage ? (
        // Muestra el Header público solo en páginas públicas
        <Header />
      ) : isAuthPage ? null : (
        // Muestra el Header para usuario autenticado en todas las páginas que no son públicas ni de login/register
        <UserHeader />
      )}

      {/* Contenedor principal para el contenido de las rutas */}
      <div style={{ flex: 1 }}>
        <Routes>
          {/* Rutas públicas */}
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path="/quienesSomos" element={<QuienesSomos />} />

          {/* Rutas privadas protegidas con PrivateRoute */}
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/modulos" element={<PrivateRoute><Modulos /></PrivateRoute>}/>
          <Route path="/modulo/:id" element={<PrivateRoute> <ModuloDetalle /> </PrivateRoute>} />
          <Route path="/ejercicio/:id/:tipo" element={<PrivateRoute> <Ejercicio /> </PrivateRoute>} />
          <Route path="/contenido/:id" element={<PrivateRoute> <ContenidoCamarero /> </PrivateRoute>} />
          <Route path="/moduloenconstruccion" element={<PrivateRoute> <ModuloEnConstruccion /> </PrivateRoute>} />
          {/* Rutas administrativas protegidas */}
          <Route path="/admin/dashboard" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/usuarios" element={<PrivateRoute><GestionUsuarios /></PrivateRoute>} />
          <Route path="/admin/ejercicios" element={<PrivateRoute><GestionEjercicios /></PrivateRoute>} />
          <Route path="/admin/Progreso" element={<PrivateRoute><ControlProgreso /></PrivateRoute>} />
        </Routes>
      </div>

      {/* Muestra el Footer solo en páginas que no sean login o register */}
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default App;
