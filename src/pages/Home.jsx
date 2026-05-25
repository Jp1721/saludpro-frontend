import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export default function Home() {
  const { estaAutenticado, usuario } = useAuth();

  return (
    <section className="hero">
      <h1>Bienvenido a SaludYa</h1>
      <p>Sistema de gestión de citas para consultorios de fisioterapia.</p>

      {estaAutenticado ? (
        <div className="hero__actions">
          <p>Hola, {usuario.nombre}. Tu rol actual es <strong>{usuario.rol}</strong>.</p>
          {usuario.rol === 'paciente' && (
            <Link to="/agendar" className="btn btn--primary">Agendar una cita</Link>
          )}
          {usuario.rol === 'doctor' && (
            <Link to="/agenda" className="btn btn--primary">Ver mi agenda</Link>
          )}
          {usuario.rol === 'admin' && (
            <Link to="/admin" className="btn btn--primary">Ir al panel</Link>
          )}
        </div>
      ) : (
        <div className="hero__actions">
          <Link to="/login" className="btn btn--primary">Iniciar sesión</Link>
          <Link to="/registro" className="btn btn--ghost">Crear cuenta</Link>
        </div>
      )}
    </section>
  );
}
