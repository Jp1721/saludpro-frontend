import api from './api.js';

export const registrar          = (datos)           => api.post('/auth/registro', datos);
export const verificarCuenta    = (datos)           => api.post('/auth/verificar-cuenta', datos);
export const reenviarCodigo     = (email)           => api.post('/auth/reenviar-codigo', { email });
export const login              = (email, password) => api.post('/auth/login', { email, password });
export const solicitarReset     = (email)           => api.post('/auth/solicitar-reset', { email });
export const verificarReset     = (datos)           => api.post('/auth/verificar-reset', datos);
export const nuevaContrasena    = (datos)           => api.post('/auth/nueva-contrasena', datos);
export const obtenerPerfil      = ()                => api.get('/auth/perfil');
export const actualizarPerfil   = (datos)           => api.put('/auth/perfil', datos);
export const cambiarContrasena  = (datos)           => api.put('/auth/cambiar-contrasena', datos);
