import { useEffect, useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import {
  listarUsuarios,
  cambiarRolUsuario,
  eliminarUsuario,
  listarDoctores,
  listarEspecialidadesAdmin,
  listarCitasAdmin,
  eliminarCitaAdmin,
  obtenerReportes,
} from '../services/adminService.js';

function DashboardAdmin() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerReportes()
      .then((r) => setDatos(r.data))
      .catch(() => setError('No se pudieron cargar los reportes.'));
  }, []);

  if (error) return <p className="form__error">{error}</p>;
  if (!datos) return <p className="loader">Cargando reportes…</p>;

  return (
    <section className="card">
      <h2>Dashboard administrativo</h2>
      <div className="stats">
        <div className="stat"><h3>{datos.totalCitas ?? 0}</h3><p>Citas totales</p></div>
        <div className="stat"><h3>{datos.citasPendientes ?? 0}</h3><p>Pendientes</p></div>
        <div className="stat"><h3>{datos.citasCompletadas ?? 0}</h3><p>Completadas</p></div>
        <div className="stat"><h3>{datos.totalUsuarios ?? 0}</h3><p>Usuarios</p></div>
        <div className="stat"><h3>{datos.totalDoctores ?? 0}</h3><p>Doctores</p></div>
      </div>
    </section>
  );
}

function GestionUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [mensaje, setMensaje] = useState(null);

  const cargar = async () => {
    const { data } = await listarUsuarios();
    setUsuarios(data.usuarios || data);
  };

  useEffect(() => { cargar(); }, []);

  const cambiarRol = async (id, rol) => {
    try {
      await cambiarRolUsuario(id, rol);
      setMensaje('Rol actualizado.');
      cargar();
    } catch (err) {
      setMensaje(err.response?.data?.mensaje || 'No se pudo cambiar el rol.');
    }
  };

  const borrar = async (id) => {
    if (!confirm('¿Eliminar usuario?')) return;
    try {
      await eliminarUsuario(id);
      cargar();
    } catch (err) {
      setMensaje(err.response?.data?.mensaje || 'No se pudo eliminar.');
    }
  };

  return (
    <section className="card">
      <h2>Usuarios</h2>
      {mensaje && <p className="form__hint">{mensaje}</p>}
      <table className="table">
        <thead>
          <tr><th>Nombre</th><th>Email</th><th>Rol</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u._id}>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>
                <select value={u.rol} onChange={(e) => cambiarRol(u._id, e.target.value)}>
                  <option value="paciente">paciente</option>
                  <option value="doctor">doctor</option>
                  <option value="admin">admin</option>
                </select>
              </td>
              <td>
                <button className="btn btn--danger" onClick={() => borrar(u._id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function GestionDoctores() {
  const [doctores, setDoctores] = useState([]);
  useEffect(() => {
    listarDoctores().then((r) => setDoctores(r.data.doctores || r.data));
  }, []);
  return (
    <section className="card">
      <h2>Doctores</h2>
      <table className="table">
        <thead>
          <tr><th>Nombre</th><th>Especialidad</th><th>Email</th></tr>
        </thead>
        <tbody>
          {doctores.map((d) => (
            <tr key={d._id}>
              <td>{d.nombre}</td>
              <td>{d.especialidad?.nombre || '—'}</td>
              <td>{d.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function GestionEspecialidades() {
  const [especialidades, setEspecialidades] = useState([]);
  useEffect(() => {
    listarEspecialidadesAdmin().then((r) =>
      setEspecialidades(r.data.especialidades || r.data)
    );
  }, []);
  return (
    <section className="card">
      <h2>Especialidades</h2>
      <ul>
        {especialidades.map((e) => (
          <li key={e._id}><strong>{e.nombre}</strong> — {e.descripcion}</li>
        ))}
      </ul>
    </section>
  );
}

function GestionCitasAdmin() {
  const [citas, setCitas] = useState([]);

  const cargar = async () => {
    const { data } = await listarCitasAdmin();
    setCitas(data.citas || data);
  };

  useEffect(() => { cargar(); }, []);

  const eliminar = async (id) => {
    if (!confirm('¿Eliminar cita definitivamente?')) return;
    await eliminarCitaAdmin(id);
    cargar();
  };

  return (
    <section className="card">
      <h2>Todas las citas</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Fecha</th><th>Paciente</th><th>Doctor</th><th>Estado</th><th></th>
          </tr>
        </thead>
        <tbody>
          {citas.map((c) => (
            <tr key={c._id}>
              <td>{new Date(c.fecha).toLocaleDateString('es-CO')} {c.horario}</td>
              <td>{c.paciente?.nombre}</td>
              <td>{c.doctor?.nombre}</td>
              <td><span className={`badge badge--${c.estado}`}>{c.estado}</span></td>
              <td>
                <button className="btn btn--danger" onClick={() => eliminar(c._id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function PanelAdmin() {
  return (
    <div className="admin">
      <nav className="admin__nav">
        <NavLink to="/admin" end>Dashboard</NavLink>
        <NavLink to="/admin/usuarios">Usuarios</NavLink>
        <NavLink to="/admin/doctores">Doctores</NavLink>
        <NavLink to="/admin/especialidades">Especialidades</NavLink>
        <NavLink to="/admin/citas">Citas</NavLink>
      </nav>
      <Routes>
        <Route index element={<DashboardAdmin />} />
        <Route path="usuarios" element={<GestionUsuarios />} />
        <Route path="doctores" element={<GestionDoctores />} />
        <Route path="especialidades" element={<GestionEspecialidades />} />
        <Route path="citas" element={<GestionCitasAdmin />} />
      </Routes>
    </div>
  );
}
