import { useEffect, useState } from 'react';
import {
  obtenerAgendaDoctor,
  agregarNotaMedica,
  completarCita,
} from '../services/citasService.js';

export default function AgendaDoctor() {
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [citaSeleccionada, setCitaSeleccionada] = useState(null);
  const [nota, setNota] = useState('');
  const [mensaje, setMensaje] = useState(null);

  const cargar = async () => {
    setCargando(true);
    try {
      const { data } = await obtenerAgendaDoctor();
      setCitas(data.citas || data);
    } catch (err) {
      setMensaje('No se pudo cargar la agenda.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const guardarNota = async () => {
    if (!nota.trim()) return;
    try {
      await agregarNotaMedica(citaSeleccionada._id, nota);
      setNota('');
      setCitaSeleccionada(null);
      setMensaje('Nota agregada correctamente.');
      cargar();
    } catch (err) {
      setMensaje(err.response?.data?.mensaje || 'No se pudo guardar la nota.');
    }
  };

  const completar = async (id) => {
    if (!confirm('¿Marcar esta cita como completada?')) return;
    try {
      await completarCita(id);
      cargar();
    } catch (err) {
      setMensaje(err.response?.data?.mensaje || 'No se pudo completar la cita.');
    }
  };

  if (cargando) return <p className="loader">Cargando agenda…</p>;

  return (
    <section className="card">
      <h2>Mi agenda</h2>
      {mensaje && <p className="form__hint">{mensaje}</p>}

      {citas.length === 0 ? (
        <p>No tienes citas programadas.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Paciente</th>
              <th>Motivo</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {citas.map((cita) => (
              <tr key={cita._id}>
                <td>{new Date(cita.fecha).toLocaleDateString('es-CO')}</td>
                <td>{cita.horario}</td>
                <td>{cita.paciente?.nombre}</td>
                <td>{cita.motivo}</td>
                <td>
                  <span className={`badge badge--${cita.estado}`}>{cita.estado}</span>
                </td>
                <td>
                  <button
                    className="btn btn--ghost"
                    onClick={() => setCitaSeleccionada(cita)}
                  >
                    Nota
                  </button>{' '}
                  {cita.estado === 'pendiente' && (
                    <button
                      className="btn btn--primary"
                      onClick={() => completar(cita._id)}
                    >
                      Completar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {citaSeleccionada && (
        <div className="modal">
          <div className="modal__content">
            <h3>Agregar nota médica</h3>
            <p>Paciente: <strong>{citaSeleccionada.paciente?.nombre}</strong></p>
            <textarea
              value={nota}
              onChange={(e) => setNota(e.target.value)}
              rows={5}
              placeholder="Observaciones, diagnóstico, tratamiento…"
            />
            <div className="actions">
              <button className="btn btn--ghost" onClick={() => setCitaSeleccionada(null)}>
                Cancelar
              </button>
              <button className="btn btn--primary" onClick={guardarNota}>
                Guardar nota
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
