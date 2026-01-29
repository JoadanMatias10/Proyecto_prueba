export function Header() {
  return (
    <header className="border-b border-pink-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/images/logo-panamericana.png" alt="Panamericana Estética" className="w-10 h-10" />
          <span className="font-semibold text-gray-900">Panamericana Estética</span>
        </div>
        <nav className="flex items-center gap-6">
          <a href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900 transition">
            Dashboard
          </a>
          <a href="/booking" className="text-sm text-gray-600 hover:text-gray-900 transition">
            Agendar Citas
          </a>
          <a href="/mis-citas" className="text-sm text-gray-600 hover:text-gray-900 transition">
            Mis citas
          </a>
          <a href="/servicios" className="text-sm text-gray-600 hover:text-gray-900 transition">
            Servicios de cuidado
          </a>
          <a href="/productos" className="text-sm text-gray-600 hover:text-gray-900 transition">
            Productos AYMA
          </a>
          <a href="/notifications" className="text-sm text-gray-600 hover:text-gray-900 transition">
            Notificaciones
          </a>
          <a href="/pagos" className="text-sm text-gray-600 hover:text-gray-900 transition">
            Pagos
          </a>
          <a href="/perfil" className="text-sm text-gray-600 hover:text-gray-900 transition">
            Mi perfil
          </a>
          <button className="text-sm font-medium text-pink-500 hover:text-pink-400 transition">Salir</button>
        </nav>
      </div>
    </header>
  );
}

export default Header;