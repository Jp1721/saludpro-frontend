import api from './api.js';

/** Usuarios */
export const listarUsuarios     = ()              => api.get('/admin/usuarios');
export const crearUsuario       = (datos)         => api.post('/admin/usuarios', datos);
export const actualizarUsuario  = (id, datos)     => api.put(`/admin/usuarios/${id}`, datos);
export const cambiarRolUsuario  = (id, rol)       => api.put(`/admin/usuarios/${id}/rol`, { rol });
export const eliminarUsuario    = (id)            => api.delete(`/admin/usuarios/${id}`);

/** Citas (administración) */
export const listarCitasAdmin   = ()              => api.get('/admin/citas');
export const obtenerCitaAdmin   = (id)            => api.get(`/admin/citas/${id}`);
export const actualizarCitaAdmin = (id, datos)    => api.put(`/admin/citas/${id}`, datos);
export const eliminarCitaAdmin  = (id)            => api.delete(`/admin/citas/${id}`);

/** Doctores */
export const registrarDoctor    = (datos)         => api.post('/admin/doctores', datos);
export const listarDoctores     = ()              => api.get('/admin/doctores');
export const actualizarDoctor   = (id, datos)     => api.put(`/admin/doctores/${id}`, datos);

/** Especialidades */
export const crearEspecialidad      = (datos)       => api.post('/admin/especialidades', datos);
export const listarEspecialidadesAdmin = ()         => api.get('/admin/especialidades');
export const actualizarEspecialidad = (id, datos)   => api.put(`/admin/especialidades/${id}`, datos);
export const eliminarEspecialidad   = (id)          => api.delete(`/admin/especialidades/${id}`);

/** Reportes */
export const obtenerReportes = () => api.get('/admin/reportes');
