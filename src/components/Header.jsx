import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export default function Header() {
  const { usuario, logout, estaAutenticado } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header__brand">
        <Link to="/">🏥 SaludYa</Link>
        <span className="header__subtitle">Fisioterapia & Rehabilitación</span>
      </div>

      <nav className="header__nav">
        {estaAutenticado ? (
          <>
            <span className="header__user">
              {usuario.nombre} ({usuario.rol})
            </span>
            <button className="btn btn--ghost" onClick={cerrarSesion}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn--ghost">Iniciar sesión</Link>
            <Link to="/registro" className="btn btn--primary">Registrarse</Link>
          </>
        )}
      </nav>
    </header>
  );
}
