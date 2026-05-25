import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

const MENUS = {
  paciente: [
    { to: '/agendar', label: 'Agendar cita' },
    { to: '/mis-citas', label: 'Mis citas' },
    { to: '/perfil', label: 'Mi perfil' },
  ],
  doctor: [
    { to: '/agenda', label: 'Mi agenda' },
    { to: '/perfil', label: 'Mi perfil' },
  ],
  admin: [
    { to: '/admin', label: 'Dashboard' },
    { to: '/admin/usuarios', label: 'Usuarios' },
    { to: '/admin/doctores', label: 'Doctores' },
    { to: '/admin/especialidades', label: 'Especialidades' },
    { to: '/admin/citas', label: 'Citas' },
    { to: '/admin/reportes', label: 'Reportes' },
  ],
};

export default function Sidebar() {
  const { usuario } = useAuth();
  if (!usuario) return null;
  const items = MENUS[usuario.rol] || [];

  return (
    <aside className="sidebar">
      <h3 className="sidebar__title">Menú</h3>
      <nav>
        <ul>
          {items.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end
                className={({ isActive }) =>
                  'sidebar__link' + (isActive ? ' sidebar__link--active' : '')
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
