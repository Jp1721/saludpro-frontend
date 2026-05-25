import { createContext, useEffect, useState, useCallback } from 'react';
import * as authService from '../services/authService.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;
    const cargarPerfil = async () => {
      if (!token) {
        setCargando(false);
        return;
      }
      try {
        const { data } = await authService.obtenerPerfil();
        if (activo) setUsuario(data.usuario || data);
      } catch (err) {
        if (activo) {
          localStorage.removeItem('token');
          setToken(null);
          setUsuario(null);
        }
      } finally {
        if (activo) setCargando(false);
      }
    };
    cargarPerfil();
    return () => { activo = false; };
  }, [token]);

  const login = useCallback(async (email, password) => {
    setError(null);
    try {
      const { data } = await authService.login(email, password);
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUsuario(data.usuario);
      return data.usuario;
    } catch (err) {
      const mensaje = err.response?.data?.mensaje || 'Error al iniciar sesión';
      setError(mensaje);
      throw new Error(mensaje);
    }
  }, []);

  const registrar = useCallback(async (datos) => {
    setError(null);
    try {
      const { data } = await authService.registrar(datos);
      return data;
    } catch (err) {
      const mensaje = err.response?.data?.mensaje || 'Error al registrar';
      setError(mensaje);
      throw new Error(mensaje);
    }
  }, []);

  const verificarCuenta = useCallback(async (datos) => {
    const { data } = await authService.verificarCuenta(datos);
    if (data.token) {
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUsuario(data.usuario);
    }
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUsuario(null);
  }, []);

  const value = {
    usuario,
    token,
    cargando,
    error,
    login,
    logout,
    registrar,
    verificarCuenta,
    estaAutenticado: !!usuario,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
