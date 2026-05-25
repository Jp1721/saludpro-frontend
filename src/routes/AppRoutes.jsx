import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import RutaProtegida from '../components/RutaProtegida.jsx';

import Home from '../pages/Home.jsx';
import Login from '../pages/Login.jsx';
import Registro from '../pages/Registro.jsx';
import AgendarCita from '../pages/AgendarCita.jsx';
import MisCitas from '../pages/MisCitas.jsx';
import AgendaDoctor from '../pages/AgendaDoctor.jsx';
import PanelAdmin from '../pages/PanelAdmin.jsx';
import NoEncontrado from '../pages/NoEncontrado.jsx';
import NoAutorizado from '../pages/NoAutorizado.jsx';

export default function AppRoutes() {
  return (
    <Layout>
      <Routes>
        {/* Públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/no-autorizado" element={<NoAutorizado />} />

        {/* Paciente */}
        <Route
          path="/agendar"
          element={
            <RutaProtegida roles={['paciente']}>
              <AgendarCita />
            </RutaProtegida>
          }
        />
        <Route
          path="/mis-citas"
          element={
            <RutaProtegida roles={['paciente']}>
              <MisCitas />
            </RutaProtegida>
          }
        />

        {/* Doctor */}
        <Route
          path="/agenda"
          element={
            <RutaProtegida roles={['doctor']}>
              <AgendaDoctor />
            </RutaProtegida>
          }
        />

        {/* Admin (subrutas anidadas dentro de PanelAdmin) */}
        <Route
          path="/admin/*"
          element={
            <RutaProtegida roles={['admin']}>
              <PanelAdmin />
            </RutaProtegida>
          }
        />

        <Route path="*" element={<NoEncontrado />} />
      </Routes>
    </Layout>
  );
}
