import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AgendamientoProvider } from '../context/AgendamientoContext.jsx';
import { useAgendamiento } from '../hooks/useAgendamiento.js';
import { useAuth } from '../hooks/useAuth.js';
import {
  listarEspecialidades,
  listarDoctoresPorEspecialidad,
  obtenerDisponibilidad,
  agendarCita,
} from '../services/citasService.js';

function WizardAgendamiento() {
  const { state, dispatch } = useAgendamiento();
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const [especialidades, setEspecialidades] = useState([]);
  const [doctores, setDoctores] = useState([]);
  const [horarios, setHorarios] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  // Cargar especialidades al montar
  useEffect(() => {
    listarEspecialidades()
      .then((r) => setEspecialidades(r.data.especialidades || r.data))
      .catch(() => setError('No se pudieron cargar las especialidades.'));
  }, []);

  // Cargar doctores cuando se elige especialidad
  useEffect(() => {
    if (!state.especialidad) return;
    listarDoctoresPorEspecialidad(state.especialidad._id)
      .then((r) => setDoctores(r.data.doctores || r.data))
      .catch(() => setError('No se pudieron cargar los doctores.'));
  }, [state.especialidad]);

  // Cargar disponibilidad cuando se elige doctor + fecha
  useEffect(() => {
    if (!state.doctor || !state.fecha) return;
    obtenerDisponibilidad(state.doctor._id, state.fecha)
      .then((r) => setHorarios(r.data.horarios || r.data))
      .catch(() => setError('No se pudo obtener la disponibilidad.'));
  }, [state.doctor, state.fecha]);

  const confirmar = async () => {
    setCargando(true);
    setError(null);
    try {
      await agendarCita({
        doctor: state.doctor._id,
        especialidad: state.especialidad._id,
        fecha: state.fecha,
        horario: state.horario,
        motivo: state.motivo,
      });
      dispatch({ type: 'RESET' });
      navigate('/mis-citas');
    } catch (err) {
      setError(err.response?.data?.mensaje || 'No se pudo agendar la cita.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="card">
      <h2>Agendar nueva cita</h2>
      <p>Paciente: <strong>{usuario?.nombre}</strong></p>
      <ol className="stepper">
        <li className={state.paso >= 1 ? 'is-active' : ''}>1. Especialidad</li>
        <li className={state.paso >= 2 ? 'is-active' : ''}>2. Doctor</li>
        <li className={state.paso >= 3 ? 'is-active' : ''}>3. Fecha</li>
        <li className={state.paso >= 4 ? 'is-active' : ''}>4. Horario</li>
        <li className={state.paso >= 5 ? 'is-active' : ''}>5. Confirmar</li>
      </ol>

      {error && <p className="form__error">{error}</p>}

      {/* Paso 1 - Especialidad */}
      {state.paso === 1 && (
        <div className="grid">
          {especialidades.map((esp) => (
            <button
              key={esp._id}
              className="grid__item"
              onClick={() => dispatch({ type: 'SET_ESPECIALIDAD', payload: esp })}
            >
              <h3>{esp.nombre}</h3>
              {esp.descripcion && <p>{esp.descripcion}</p>}
            </button>
          ))}
        </div>
      )}

      {/* Paso 2 - Doctor */}
      {state.paso === 2 && (
        <div className="grid">
          {doctores.map((doc) => (
            <button
              key={doc._id}
              className="grid__item"
              onClick={() => dispatch({ type: 'SET_DOCTOR', payload: doc })}
            >
              <h3>{doc.nombre}</h3>
              <p>{doc.especialidad?.nombre}</p>
            </button>
          ))}
        </div>
      )}

      {/* Paso 3 - Fecha */}
      {state.paso === 3 && (
        <div className="form">
          <label>Selecciona la fecha
            <input
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              onChange={(e) => dispatch({ type: 'SET_FECHA', payload: e.target.value })}
            />
          </label>
        </div>
      )}

      {/* Paso 4 - Horario */}
      {state.paso === 4 && (
        <div className="grid grid--small">
          {horarios.length === 0 && <p>No hay horarios disponibles para esa fecha.</p>}
          {horarios.map((h) => (
            <button
              key={h.hora || h}
              className="grid__item"
              disabled={h.ocupado}
              onClick={() => dispatch({ type: 'SET_HORARIO', payload: h.hora || h })}
            >
              {h.hora || h}
            </button>
          ))}
        </div>
      )}

      {/* Paso 5 - Confirmar */}
      {state.paso === 5 && (
        <div className="form">
          <p><strong>Especialidad:</strong> {state.especialidad?.nombre}</p>
          <p><strong>Doctor:</strong> {state.doctor?.nombre}</p>
          <p><strong>Fecha:</strong> {state.fecha} a las {state.horario}</p>
          <label>Motivo de la consulta
            <textarea
              value={state.motivo}
              onChange={(e) => dispatch({ type: 'SET_MOTIVO', payload: e.target.value })}
              rows={3}
              required
            />
          </label>
          <button onClick={confirmar} disabled={cargando} className="btn btn--primary">
            {cargando ? 'Agendando…' : 'Confirmar cita'}
          </button>
        </div>
      )}

      <div className="actions">
        {state.paso > 1 && (
          <button onClick={() => dispatch({ type: 'RETROCEDER' })} className="btn btn--ghost">
            ← Atrás
          </button>
        )}
        <button onClick={() => dispatch({ type: 'RESET' })} className="btn btn--ghost">
          Reiniciar
        </button>
      </div>
    </section>
  );
}

export default function AgendarCita() {
  return (
    <AgendamientoProvider>
      <WizardAgendamiento />
    </AgendamientoProvider>
  );
}
