import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Footer from "./footer"; // ✅ Footer debe ser export default en footer.tsx

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard" },
  { to: "/admin/booking", label: "Agendar citas" },
  { to: "/admin/mis-citas", label: "Mis citas" },
  { to: "/admin/servicios", label: "Servicios" },
  { to: "/admin/productos", label: "Productos" },
  { to: "/admin/pagos", label: "Pagos" },
  { to: "/admin/perfil", label: "Mi perfil" },
];

export default function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth"); // ✅ cierra sesión
    navigate("/"); // ✅ regresa a home
  };

  return (
    <div className="min-h-screen bg-pink-50 text-slate-900 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-pink-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between py-3">
            {/* Brand */}
            <div className="flex items-center gap-3">
              {/* ✅ En Vite las imágenes van en /public
                  Si tu logo está en public/images/logo-panamericana.png deja así:
                  src="/images/logo-panamericana.png"
                  Si está en public/logo-panamericana.png usa src="/logo-panamericana.png"
              */}
              <img
                src="/images/logo-panamericana.png"
                className="h-10 w-10 rounded-lg object-contain"
                alt="Logo"
              />
              <div>
                <p className="text-sm font-semibold leading-4 text-slate-900">
                  Estética Panamericana
                </p>
                <p className="text-xs text-pink-500">Panel administrativo</p>
              </div>
            </div>

            {/* Acciones */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate("/")}
                className="rounded-xl border border-pink-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-pink-50"
              >
                Ir a Home
              </button>

              <button
                onClick={handleLogout}
                className="rounded-xl bg-pink-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-pink-400"
              >
                Salir
              </button>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex gap-2 overflow-x-auto pb-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    "whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition",
                    isActive
                      ? "bg-pink-100 text-pink-600 ring-1 ring-pink-300"
                      : "text-slate-600 hover:bg-pink-50 hover:text-pink-500",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-4 py-8 flex-1 w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
