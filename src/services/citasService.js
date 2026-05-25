import api from './api.js';

/** Catálogos accesibles a cualquier autenticado */
export const listarEspecialidades        = ()                       => api.get('/citas/especialidades');
export const listarDoctoresPorEspecialidad = (especialidadId)       => api.get(`/citas/doctores-por-especialidad/${especialidadId}`);
export const obtenerDisponibilidad        = (doctorId, fecha)       => api.get(`/citas/disponibilidad/${doctorId}/${fecha}`);

/** Paciente */
export const agendarCita    = (cita)        => api.post('/citas', cita);
export const listarMisCitas = ()            => api.get('/citas/mis-citas');
export const editarCita     = (id, datos)   => api.put(`/citas/${id}`, datos);
export const cancelarCita   = (id)          => api.delete(`/citas/${id}`);

/** Doctor */
export const obtenerAgendaDoctor = ()               => api.get('/citas/doctor/agenda');
export const reasignarCita       = (id, datos)      => api.put(`/citas/${id}/reasignar`, datos);
export const agregarNotaMedica   = (id, nota)       => api.post(`/citas/${id}/notas`, { nota });
export const completarCita       = (id)             => api.put(`/citas/${id}/completar`);
export const verHistorialPaciente = (pacienteId)    => api.get(`/citas/historial/${pacienteId}`);

/** Regla de negocio cliente: no se puede editar/cancelar a menos de 3 horas */
export const puedeEditarCita = (fechaHora) => {
  const diferenciaMs = new Date(fechaHora).getTime() - Date.now();
  return diferenciaMs > 3 * 60 * 60 * 1000;
};
