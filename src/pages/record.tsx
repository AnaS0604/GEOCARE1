import "./record.css"
import fondo from "../assets/registro.png"
import { useNavigate } from "react-router-dom"; //Importar la herramienta
import { useState } from "react";


/**
 * Componente Registro
 * 
 * Pantalla de registro independiente (alternativa al panel deslizante de Login).
 * Permite a los usuarios crear una nueva cuenta en GeoCare.
 */
function Registro() {
  const navigate = useNavigate();
  return (
    <div
      className="registro-fondo"
      style={{ backgroundImage: `url(${fondo})` }}
    >
      {/* Botón para regresar a la pantalla de inicio de sesión */}
      <button 
  className="btn-volver" // Boton para regresar a login 
  onClick={() => navigate("/")}
>
  ←
</button>

      <div className="registro-box">
        <h1 className="titulo">GEOCARE</h1>

        {/* Campos del formulario */}
        <label>Nombre</label>
        <input type="text" placeholder="Nombre" />

        <label>Apellidos</label>
        <input type="text" placeholder="Ingresar apellidos" />

        <label>Correo Electronico</label>
        <input type="email" placeholder="Ingresar correo" />

        <label>Contraseña</label>
        <input type="password" placeholder="Contraseña"/>
        
        {/* Botón de acción para registrar */}
        <button className="btn" onClick={() => navigate("/mapa")}>
  Registrar
</button>

 
      </div>
    </div>
  )
}

export default Registro
