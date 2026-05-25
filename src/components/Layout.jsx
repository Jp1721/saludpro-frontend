import Header from './Header.jsx';
import Sidebar from './Sidebar.jsx';
import { useAuth } from '../hooks/useAuth.js';

export default function Layout({ children }) {
  const { estaAutenticado } = useAuth();
  return (
    <div className="layout">
      <Header />
      <div className="layout__body">
        {estaAutenticado && <Sidebar />}
        <main className="layout__main">{children}</main>
      </div>
    </div>
  );
}
