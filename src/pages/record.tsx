import "./record.css"
import fondo from "../assets/registro.png"
import { useNavigate } from "react-router-dom"; //Importar la herramienta
import { useState } from "react";


function Registro() {
  const navigate = useNavigate();
  return (
    <div
      className="registro-fondo"
      style={{ backgroundImage: `url(${fondo})` }}
    >
      <button 
  className="btn-volver" // Boton para regresar a login 
  onClick={() => navigate("/")}
>
  ←
</button>

      <div className="registro-box">
        <h1 className="titulo">GEOCARE</h1>

        <label>Nombre</label>
        <input type="text" placeholder="Nombre" />

        <label>Apellidos</label>
        <input type="text" placeholder="Ingresar apellidos" />

        <label>Correo Electronico</label>
        <input type="email" placeholder="Ingresar correo" />

        <label>Contraseña</label>
        <input type="password" placeholder="Contraseña"/>
        
        <button className="btn" onClick={() => navigate("/mapa")}>
  Registrar
</button>

 
      </div>
    </div>
  )
}

export default Registro
