import { createContext, useReducer } from 'react';

export const AgendamientoContext = createContext(null);

const estadoInicial = {
  paso: 1,
  especialidad: null,
  doctor: null,
  fecha: null,
  horario: null,
  motivo: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ESPECIALIDAD':
      return { ...estadoInicial, paso: 2, especialidad: action.payload };
    case 'SET_DOCTOR':
      return { ...state, paso: 3, doctor: action.payload, fecha: null, horario: null };
    case 'SET_FECHA':
      return { ...state, paso: 4, fecha: action.payload, horario: null };
    case 'SET_HORARIO':
      return { ...state, paso: 5, horario: action.payload };
    case 'SET_MOTIVO':
      return { ...state, motivo: action.payload };
    case 'RETROCEDER':
      return { ...state, paso: Math.max(1, state.paso - 1) };
    case 'RESET':
      return estadoInicial;
    default:
      return state;
  }
}

export function AgendamientoProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, estadoInicial);
  return (
    <AgendamientoContext.Provider value={{ state, dispatch }}>
      {children}
    </AgendamientoContext.Provider>
  );
}
