import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Login.css";
import fondo from "../assets/img.png"; // Usando tu imagen de fondo original

function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  return (
    <div className="auth-page" style={{ backgroundImage: `url(${fondo})` }}>
      <div className="fondo-overlay" />
      
      <div className={`container ${isSignUp ? "right-panel-active" : ""}`} id="container">
        
        {/* FORMULARIO DE REGISTRO (Sign Up) */}
        <div className="form-container sign-up-container">
          <form>
            <h1>Crear Cuenta</h1>
            <span>Usa tu correo para el registro en GeoCare</span>
            <input type="text" placeholder="Nombre" />
            <input type="text" placeholder="Apellidos" />
            <input type="email" placeholder="Correo" />
            <input type="password" placeholder="Contraseña" />
            <button type="button" onClick={() => navigate("/mapa")}>Registrar</button>
            <p className="mobile-only-link" onClick={() => setIsSignUp(false)}>
                ¿Ya tienes cuenta? Inicia sesión
            </p>
          </form>
        </div>

        {/* FORMULARIO DE LOGIN (Sign In) */}
        <div className="form-container sign-in-container">
          <form>
            <h1 className="titulo-llamativo">GEOCARE</h1>
            <span>Inicia sesión con tu cuenta</span>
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
            <button type="button" onClick={() => navigate("/mapa")}>Iniciar Sesión</button>
            <button type="button" className="btn-transparente" onClick={() => setIsSignUp(true)}>
        Crear Cuenta
    </button>
             {/*<button className="ghost" onClick={() => setIsSignUp(true)}>Crear Cuenta</button>*/}
            <p className="mobile-only-link" onClick={() => setIsSignUp(true)}>
                ¿Eres nuevo? Crea una cuenta
            </p>
          </form>
        </div>

        {/* CONTENEDOR DEL OVERLAY (Lo que se desliza) */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>¡Bienvenido!</h1>
              <p>Si ya tienes una cuenta de GeoCare, inicia sesión para continuar.</p>
              <button className="ghost" onClick={() => setIsSignUp(false)}>Regresar al Login</button>
            </div>
            <div className="overlay-panel overlay-right">
              <h2>¿Eres nuevo?</h2>
              <p>Regístrate y comienza a utilizar nuestras herramientas de geolocalización.</p>
             {/* <p>Permite ubicar clínicas cercanas, visualizar servicios activos en tiempo real, mostrar campañas vigentes automáticamente y administrar la información de los servicios.</p>

              {/*<button className="ghost" onClick={() => setIsSignUp(true)}>Crear Cuenta</button>*/}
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