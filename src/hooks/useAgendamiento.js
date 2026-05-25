import { useContext } from 'react';
import { AgendamientoContext } from '../context/AgendamientoContext.jsx';

export function useAgendamiento() {
  const ctx = useContext(AgendamientoContext);
  if (!ctx) {
    throw new Error('useAgendamiento debe usarse dentro de un <AgendamientoProvider>');
  }
  return ctx;
}
