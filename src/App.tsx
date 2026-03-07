// src/App.tsx
import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login" // El nuevo Login unificado
import Mapa from "./pages/Usuario/Busqueda"
import AdminDashboard from "./pages/Administrador/AdminDashboard"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/mapa" element={<Mapa />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  )
}

export default App