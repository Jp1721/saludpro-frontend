import { Link } from 'react-router-dom';

export default function NoEncontrado() {
  return (
    <section className="card card--centered">
      <h2>404 - Página no encontrada</h2>
      <p>La ruta solicitada no existe.</p>
      <Link to="/" className="btn btn--primary">Volver al inicio</Link>
    </section>
  );
}
