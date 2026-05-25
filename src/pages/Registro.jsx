import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export default function Registro() {
  const { registrar, verificarCuenta } = useAuth();
  const navigate = useNavigate();

  const [paso, setPaso] = useState(1); // 1: datos, 2: verificación
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    password: '',
    telefono: '',
    documento: '',
  });
  const [codigo, setCodigo] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  const cambiar = (campo) => (e) =>
    setForm((prev) => ({ ...prev, [campo]: e.target.value }));

  const enviarRegistro = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje(null);
    try {
      await registrar(form);
      setMensaje('Se envió un código de 6 dígitos a tu correo.');
      setPaso(2);
    } catch (err) {
      setMensaje(err.message);
    } finally {
      setCargando(false);
    }
  };

  const enviarCodigo = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje(null);
    try {
      await verificarCuenta({ email: form.email, codigo });
      navigate('/');
    } catch (err) {
      setMensaje(err.response?.data?.mensaje || 'Código inválido');
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="card card--centered">
      {paso === 1 && (
        <>
          <h2>Crear cuenta de paciente</h2>
          <form onSubmit={enviarRegistro} className="form">
            <label>Nombre completo
              <input value={form.nombre} onChange={cambiar('nombre')} required />
            </label>
            <label>Documento
              <input value={form.documento} onChange={cambiar('documento')} required />
            </label>
            <label>Teléfono
              <input value={form.telefono} onChange={cambiar('telefono')} required />
            </label>
            <label>Correo electrónico
              <input type="email" value={form.email} onChange={cambiar('email')} required />
            </label>
            <label>Contraseña
              <input
                type="password"
                value={form.password}
                onChange={cambiar('password')}
                required
                minLength={8}
              />
            </label>

            {mensaje && <p className="form__error">{mensaje}</p>}

            <button type="submit" disabled={cargando} className="btn btn--primary">
              {cargando ? 'Enviando…' : 'Registrarme'}
            </button>
          </form>
          <p className="form__hint">
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </>
      )}

      {paso === 2 && (
        <>
          <h2>Verifica tu cuenta</h2>
          <p>Ingresa el código de 6 dígitos que enviamos a <strong>{form.email}</strong>.</p>
          <form onSubmit={enviarCodigo} className="form">
            <label>Código de verificación
              <input
                value={codigo}
                onChange={(e) => setCodigo(e.target.value)}
                maxLength={6}
                pattern="[0-9]{6}"
                required
              />
            </label>

            {mensaje && <p className="form__error">{mensaje}</p>}

            <button type="submit" disabled={cargando} className="btn btn--primary">
              {cargando ? 'Verificando…' : 'Verificar cuenta'}
            </button>
          </form>
        </>
      )}
    </section>
  );
}
