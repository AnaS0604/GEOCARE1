import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [seccionActual, setSeccionActual] = useState("campañas");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(false);
  const [idActual, setIdActual] = useState<number | null>(null);

  const nombreSedeFija = "Hospital General de Puebla";
  const hoy = new Date().toISOString().split('T')[0];

  // --- NUEVA LISTA DE OPCIONES PREDEFINIDAS ---
  const opcionesDeCampañas = [
    "Vacunación Influenza",
    "Jornada de Salud Dental",
    "Campaña de Mastografía",
    "Control de Diabetes e Hipertensión",
    "Vacunación Infantil (Esquema Completo)",
    "Detección de Glaucoma",
    "Salud Mental y Bienestar"
  ];

  const [campañas, setCampañas] = useState([
    { 
      id: 1, 
      nombre: "Vacunación Influenza", 
      cupo: 100, 
      estado: "Activo",
      inicio: "2026-02-01",
      fin: "2026-02-20" 
    }
  ]);

  const [nuevaCampaña, setNuevaCampaña] = useState({
    nombre: opcionesDeCampañas[0], // Empezamos con la primera de la lista
    cupo: "",
    inicio: "",
    fin: "",
    estado: "Activo"
  });

  const obtenerEstadoReal = (camp: any) => {
    if (hoy > camp.fin) return "Finalizado";
    return camp.estado;
  };

  const prepararEdicion = (campaña: any) => {
    setNuevaCampaña({ ...campaña });
    setIdActual(campaña.id);
    setEditando(true);
    setModalAbierto(true);
  };

  const guardarCampaña = (e: React.FormEvent) => {
    e.preventDefault();
    if (editando && idActual !== null) {
      setCampañas(campañas.map(c => c.id === idActual ? { ...nuevaCampaña, id: idActual, cupo: Number(nuevaCampaña.cupo) } : c));
    } else {
      const id = Date.now();
      setCampañas([...campañas, { ...nuevaCampaña, id, cupo: Number(nuevaCampaña.cupo) }]);
    }
    cerrarModal();
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setEditando(false);
    setNuevaCampaña({ nombre: opcionesDeCampañas[0], cupo: "", inicio: "", fin: "", estado: "Activo" });
  };

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">GeoCare 🛡️</div>
        <p className="sidebar-subtitle">Admin de Sede</p>
        <nav>
          <button className={`nav-item ${seccionActual === "campañas" ? "active" : ""}`} onClick={() => setSeccionActual("campañas")}>💉 Mis Campañas</button>
          <button className={`nav-item ${seccionActual === "stats" ? "active" : ""}`} onClick={() => setSeccionActual("stats")}>📊 Estadísticas</button>
        </nav>
        <button className="logout-btn" onClick={() => navigate('/')}>Cerrar Sesión</button>
      </aside>

      <main className="main-content">
        {seccionActual === "campañas" ? (
          <>
            <header className="main-header">
              <div>
                <h1>{nombreSedeFija}</h1>
                <p>Gestión de Campañas</p>
              </div>
              <button className="add-btn" onClick={() => setModalAbierto(true)}>+ Nueva Campaña</button>
            </header>

            <section className="table-section">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Campaña Seleccionada</th>
                    <th>Vigencia</th>
                    <th>Cupos</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {campañas.map((camp) => {
                    const estadoReal = obtenerEstadoReal(camp);
                    return (
                      <tr key={camp.id}>
                        <td className="bold-text">{camp.nombre}</td>
                        <td>{camp.inicio} al {camp.fin}</td>
                        <td>{camp.cupo}</td>
                        <td><span className={`status ${estadoReal.toLowerCase()}`}>{estadoReal}</span></td>
                        <td>
                          <button className="action-btn edit" onClick={() => prepararEdicion(camp)}>✏️</button>
                          <button className="action-btn delete" onClick={() => setCampañas(campañas.filter(c => c.id !== camp.id))}>🗑️</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          </>
        ) : (
          <div className="stats-container">
            <header className="main-header">
              <h1>Estadísticas</h1>
              <div className="stats-grid">
                 <div className="stat-card"><h3>Cupos Totales</h3><p>85% Reservados</p></div>
              </div>
            </header>
          </div>
        )}
      </main>

      {modalAbierto && (
        <div className="modal-overlay">
          <div className="admin-modal">
            <h2>{editando ? "Editar Campaña" : "Seleccionar Campaña"}</h2>
            <form onSubmit={guardarCampaña}>
              <div className="form-group">
                <label>Selecciona la Campaña</label>
                {/* --- CAMBIAMOS INPUT POR SELECT --- */}
                <select   
                  className="admin-select"
                  value={nuevaCampaña.nombre} 
                  onChange={(e) => setNuevaCampaña({...nuevaCampaña, nombre: e.target.value})}
                >
                  {opcionesDeCampañas.map((opcion, index) => (
                    <option key={index} value={opcion}>{opcion}</option>
                  ))}
                </select>
              </div>
              
              <div className="row-form">
                <div className="form-group">
                  <label>Inicio</label>
                  <input type="date" required value={nuevaCampaña.inicio} onChange={(e) => setNuevaCampaña({...nuevaCampaña, inicio: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Fin</label>
                  <input type="date" required value={nuevaCampaña.fin} onChange={(e) => setNuevaCampaña({...nuevaCampaña, fin: e.target.value})} />
                </div>
              </div>
              <div className="row-form">
                <div className="form-group">
                  <label>Cupos</label>
                  <input type="number" required value={nuevaCampaña.cupo} onChange={(e) => setNuevaCampaña({...nuevaCampaña, cupo: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Estado</label>
                  <select value={nuevaCampaña.estado} onChange={(e) => setNuevaCampaña({...nuevaCampaña, estado: e.target.value})}>
                    <option value="Activo">Activo</option>
                    <option value="Inactivo">Inactivo</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-cancelar" onClick={cerrarModal}>Cancelar</button>
                <button type="submit" className="btn-aplicar">Confirmar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;