import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Login.css";
import fondo from "../assets/img.png"; // Usando tu imagen de fondo original

/**
 * Componente Login
 * 
 * Este componente maneja la interfaz de usuario para el inicio de sesión y el registro de nuevos usuarios.
 * Utiliza un efecto de "panel deslizante" para alternar entre los formularios de Login y Sign Up.
 */
function Login() {
  // Estado para alternar entre el panel de registro (true) y el de inicio de sesión (false)
  const [isSignUp, setIsSignUp] = useState(false);
  
  // Estados para almacenar las credenciales del usuario en el formulario de login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Hook de navegación para redirigir al usuario después de una acción exitosa
  const navigate = useNavigate();

  return (
    <div className="auth-page" style={{ backgroundImage: `url(${fondo})` }}>
      {/* Capa de superposición para oscurecer el fondo */}
      <div className="fondo-overlay" />
      
      {/* Contenedor principal. La clase 'right-panel-active' controla la animación del panel deslizante */}
      <div className={`container ${isSignUp ? "right-panel-active" : ""}`} id="container">
        
        {/* FORMULARIO DE REGISTRO (Sign Up) */}
        {/* Este contenedor se muestra cuando isSignUp es true */}
        <div className="form-container sign-up-container">
          <form>
            <h1>Crear Cuenta</h1>
            <span>Usa tu correo para el registro en GeoCare</span>
            {/* Campos del formulario de registro */}
            <input type="text" placeholder="Nombre" />
            <input type="text" placeholder="Apellidos" />
            <input type="email" placeholder="Correo" />
            <input type="password" placeholder="Contraseña" />
            
            {/* Botón para enviar el registro (actualmente redirige al mapa) */}
            <button type="button" onClick={() => navigate("/mapa")}>Registrar</button>
            
            {/* Enlace visible solo en móviles para cambiar a inicio de sesión */}
            <p className="mobile-only-link" onClick={() => setIsSignUp(false)}>
                ¿Ya tienes cuenta? Inicia sesión
            </p>
          </form>
        </div>

        {/* FORMULARIO DE LOGIN (Sign In) */}
        {/* Este contenedor es el predeterminado o cuando isSignUp es false */}
        <div className="form-container sign-in-container">
          <form>
            <h1 className="titulo-llamativo">GEOCARE</h1>
            <span>Inicia sesión con tu cuenta</span>
            
            {/* Inputs controlados para email y contraseña */}
            <input 
              type="email" 
              placeholder="Correo electrónico" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input 
              type="password" 
              placeholder="Contraseña" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            
            <a href="#" className="login-ora">¿Olvidaste tu contraseña?</a>
            
            {/* Botón de inicio de sesión */}
            <button type="button" onClick={() => navigate("/mapa")}>Iniciar Sesión</button>
            
            {/* Botón adicional para cambiar al modo de registro */}
            <button type="button" className="btn-transparente" onClick={() => setIsSignUp(true)}>
        Crear Cuenta
    </button>
             {/*<button className="ghost" onClick={() => setIsSignUp(true)}>Crear Cuenta</button>*/}
            
            {/* Enlace móvil para cambiar a registro */}
            <p className="mobile-only-link" onClick={() => setIsSignUp(true)}>
                ¿Eres nuevo? Crea una cuenta
            </p>
          </form>
        </div>

        {/* CONTENEDOR DEL OVERLAY (Lo que se desliza) */}
        {/* Este panel contiene la información estática y los botones para alternar entre modos en escritorio */}
        <div className="overlay-container">
          <div className="overlay">
            {/* Panel izquierdo: Se muestra cuando estamos en modo Sign Up (para volver a Login) */}
            <div className="overlay-panel overlay-left">
              <h1>¡Bienvenido!</h1>
              <p>Si ya tienes una cuenta de GeoCare, inicia sesión para continuar.</p>
              <button className="ghost" onClick={() => setIsSignUp(false)}>Regresar al Login</button>
            </div>
            
            {/* Panel derecho: Se muestra cuando estamos en modo Login (para ir a Sign Up) */}
            <div className="overlay-panel overlay-right">
              <h2>¿Eres nuevo?</h2>
              <p>Regístrate y comienza a utilizar nuestras herramientas de geolocalización.</p>
             {/* <p>Permite ubicar clínicas cercanas, visualizar servicios activos en tiempo real, mostrar campañas vigentes automáticamente y administrar la información de los servicios.</p>

              {/*<button className="ghost" onClick={() => setIsSignUp(true)}>Crear Cuenta</button>*/}
          
          {/* Información desplegable sobre las características de la aplicación */}
          <div className="desplegables-container">
             <details>
                 <summary>Ubicación de clínicas</summary>
                 <p>Permite ubicar clínicas cercanas de forma rápida y eficiente.</p>
              </details>
    
              <details>
                 <summary>Servicios en tiempo real</summary>
                 <p>Visualiza servicios activos y disponibilidad al instante.</p>
             </details>

              <details>
                 <summary>Campañas y Gestión</summary>
                 <p>Muestra campañas vigentes automáticamente y administra la información de los servicios.</p>
              </details>
            </div>
           </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;