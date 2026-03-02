import { useState } from "react"
import { Routes, Route, useNavigate } from "react-router-dom"
import "./Login.css"
import fondo from "./assets/img.png"
import Registro from "./pages/record"
import Mapa from "./pages/Usuario/Busqueda" // <--- Importa tu componente de mapa
import AdminDashboard from "./pages/Administrador/AdminDashboard" //componente del admin



{/*import logo from "./assets/Logo1.png"*/}


function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()


  return (
    <div
      className="fondo"

      style={{ backgroundImage: `url(${fondo})` }}
    >
      <div className="fondo-overlay" />

      <div className="login-box">
       {/*<img src={logo} alt="Logo1" className="logo" /> */}

         <h1>GEOCARE</h1> 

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

        <a href="#" className="login-ora">
          ¿Olvidaste tu contraseña?
        </a>

        <button onClick={()=>navigate("/mapa")}>Iniciar Sesión</button>
        <button onClick={() => navigate("/registro")}>Registrarse</button>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      {/* Ruta para el Login (Pantalla principal) */}
      <Route path="/" element={<Login/>} />
      {/* Ruta para el Registro */}
      <Route path="/registro" element={<Registro />} />
      <Route path="/mapa" element={<Mapa />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  )
}

export default App 