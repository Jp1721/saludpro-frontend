import { Link } from 'react-router-dom';

export default function NoAutorizado() {
  return (
    <section className="card card--centered">
      <h2>403 - Acceso denegado</h2>
      <p>Tu rol no tiene permisos para acceder a esta sección.</p>
      <Link to="/" className="btn btn--primary">Volver al inicio</Link>
    </section>
  );
}
