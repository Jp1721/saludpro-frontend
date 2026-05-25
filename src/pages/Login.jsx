import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.from?.pathname || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje(null);
    try {
      const usuario = await login(email, password);
      if (usuario.rol === 'paciente') navigate('/agendar');
      else if (usuario.rol === 'doctor') navigate('/agenda');
      else if (usuario.rol === 'admin') navigate('/admin');
      else navigate(destino);
    } catch (err) {
      setMensaje(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="card card--centered">
      <h2>Iniciar sesión</h2>
      <form onSubmit={onSubmit} className="form">
        <label>
          Correo electrónico
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </label>

        {mensaje && <p className="form__error">{mensaje}</p>}

        <button type="submit" disabled={cargando} className="btn btn--primary">
          {cargando ? 'Ingresando…' : 'Ingresar'}
        </button>
      </form>

      <p className="form__hint">
        ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
      </p>
    </section>
  );
}
