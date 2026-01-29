import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./assets/Componentes/home";
import Layout from "./assets/Componentes/layout";
import Login from "./assets/Componentes/login";
import Registro from "./assets/Componentes/registro";

// páginas admin
import DashboardPage from "./assets/Componentes/dashboard";
import Reservas from "./assets/Componentes/reservas";
import CitasPagina from "./assets/Componentes/citas-pagina";
import DetalleProducto from "./assets/Componentes/detalle-producto";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLICO */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Si tu Registro es solo el formulario, te conviene envolverlo en una página,
           pero si así lo quieres, funciona igual */}
        <Route path="/registro" element={<Registro />} />

        {/* ADMIN */}
        <Route path="/admin" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="booking" element={<Reservas />} />
          <Route path="mis-citas" element={<CitasPagina />} />
          <Route path="productos" element={<DetalleProducto />} />
          <Route path="servicios" element={<div className="p-8">Servicios próximamente</div>} />
          <Route path="pagos" element={<div className="p-8">Pagos próximamente</div>} />
          <Route path="perfil" element={<div className="p-8">Perfil próximamente</div>} />
          <Route path="*" element={<div className="p-8">Página no encontrada</div>} />
        </Route>

        {/* Not found global */}
        <Route path="*" element={<div className="p-8">Página no encontrada</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
