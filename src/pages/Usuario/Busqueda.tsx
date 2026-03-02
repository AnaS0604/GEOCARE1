import { GoogleMap, useLoadScript } from "@react-google-maps/api"
import { useState } from "react"
import "./Busqueda.css"
import { useNavigate } from "react-router-dom"

function Mapa() {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  })
// 1. Inicializamos la navegación (Para evitar error de 'navigate undefined')
  const navigate = useNavigate();

  // 2. Estados (Organizados y sin duplicados)
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [mostrarFiltro, setMostrarFiltro] = useState(false)
  const [search, setSearch] = useState("")
  const [campañaSeleccionada, setCampañaSeleccionada] = useState("")
const [resultados] = useState([
    { id: 1, nombre: "Hospital General Puebla", direccion: "Calle 13 Sur", cupo: "Disponible" },
    { id: 2, nombre: "Clínica Dental Sur", direccion: "Av. Reforma 204", cupo: "Lleno" }
  ]);

  if (!isLoaded) return <div>Cargando mapa...</div>

  return (
    <div className="mapa-container">

{/* BOTÓN HAMBURGUESA */}
      <button className="icon-btn" onClick={() => setMenuAbierto(!menuAbierto)}>
        ☰
      </button>

{/* MENÚ DESPLEGABLE */}
      {menuAbierto && (
        <div className="menu-desplegable">
          <button onClick={() => { setMostrarFiltro(true); setMenuAbierto(false); }}>
            🔍 Filtrar Campañas
          </button>
          <button onClick={() => navigate("/")}>
            🚪 Cerrar Sesión
          </button>
        </div>
      )}

      {/* Barra estilo Google */}
      <div className="google-search">
        <span className="icon">🔍</span>
        <input
          type="text"
          placeholder="Buscar en GeoCare"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

{/* LISTA DE RESULTADOS (Aparece al escribir) */}
      {search.length > 0 && (
        <div className="lista-resultados">
          <h3>Resultados para "{search}"</h3>
          <div className="scroll-area">
            {resultados.map((item) => (
              <div key={item.id} className="tarjeta-resultado">
                <h4>{item.nombre}</h4>
                <p>{item.direccion}</p>
                <span className={`tag-cupo ${item.cupo === "Lleno" ? "rojo" : "verde"}`}>
                  {item.cupo}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <GoogleMap
        mapContainerStyle={{ width: "99%", height: "99vh" }}
        center={{ lat: 19.0414, lng: -98.2063 }}
        zoom={14}
      />

{/* MODAL DE FILTRADO (Se activa desde el menú) */}
      {mostrarFiltro && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Filtrar Campañas</h2>
              <button className="close-x" onClick={() => setMostrarFiltro(false)}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="input-group-full">
                <label>Selecciona la Campaña</label>
                <select 
                  className="select-campaña"
                  value={campañaSeleccionada}
                  onChange={(e) => setCampañaSeleccionada(e.target.value)}
                >
                  <option value="">Todas las campañas</option>
                  <option value="vacunacion">Vacunación</option>
                  <option value="dental">Salud Dental</option>
                </select>
              </div>

              <div className="input-group">
                <label>Fecha inicio</label>
                <input type="date" />
              </div>
              <div className="input-group">
                <label>Fecha fin</label>
                <input type="date" />
              </div>
              
              <div className="toggle-group">
                <input type="checkbox" id="cupo" />
                <label htmlFor="cupo">Solo con cupo disponible</label>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-cancelar" onClick={() => setMostrarFiltro(false)}>Cancelar</button>
              <button className="btn-aplicar" onClick={() => setMostrarFiltro(false)}>Aplicar filtro</button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default Mapa