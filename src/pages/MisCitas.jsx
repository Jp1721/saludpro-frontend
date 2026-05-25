import { useEffect, useState } from 'react';
import {
  listarMisCitas,
  cancelarCita,
  puedeEditarCita,
} from '../services/citasService.js';

export default function MisCitas() {
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState(null);

  const cargar = async () => {
    setCargando(true);
    try {
      const { data } = await listarMisCitas();
      setCitas(data.citas || data);
    } catch (err) {
      setMensaje('No se pudieron cargar las citas.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const cancelar = async (id) => {
    if (!confirm('¿Estás seguro de cancelar esta cita?')) return;
    try {
      await cancelarCita(id);
      setMensaje('Cita cancelada correctamente.');
      cargar();
    } catch (err) {
      setMensaje(err.response?.data?.mensaje || 'No se pudo cancelar la cita.');
    }
  };

  if (cargando) return <p className="loader">Cargando citas…</p>;

  return (
    <section className="card">
      <h2>Mis citas</h2>
      {mensaje && <p className="form__hint">{mensaje}</p>}

      {citas.length === 0 ? (
        <p>No tienes citas agendadas.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Doctor</th>
              <th>Especialidad</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {citas.map((cita) => {
              const editable = puedeEditarCita(`${cita.fecha}T${cita.horario}`);
              return (
                <tr key={cita._id}>
                  <td>{new Date(cita.fecha).toLocaleDateString('es-CO')}</td>
                  <td>{cita.horario}</td>
                  <td>{cita.doctor?.nombre}</td>
                  <td>{cita.especialidad?.nombre}</td>
                  <td>
                    <span className={`badge badge--${cita.estado}`}>
                      {cita.estado}
                    </span>
                  </td>
                  <td>
                    {editable && cita.estado === 'pendiente' ? (
                      <button
                        className="btn btn--danger"
                        onClick={() => cancelar(cita._id)}
                      >
                        Cancelar
                      </button>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}
