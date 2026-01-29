import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white border-t-2 border-pink-200">
      {/* Sección Principal */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y Descripción */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/logo-panamericana.png"
                alt="Panamericana Estética"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="font-bold text-gray-900">Panamericana</h3>
                <p className="text-sm text-pink-500 font-medium">Estética</p>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              Tu destino de belleza y bienestar. Ofrecemos servicios de alta calidad para realzar tu belleza natural.
            </p>

            {/* Redes Sociales */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-pink-100 hover:bg-pink-500 text-pink-500 hover:text-white rounded-full flex items-center justify-center transition"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-pink-100 hover:bg-pink-500 text-pink-500 hover:text-white rounded-full flex items-center justify-center transition"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
                </svg>
              </a>

              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-pink-100 hover:bg-pink-500 text-pink-500 hover:text-white rounded-full flex items-center justify-center transition"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Enlaces públicos */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 text-lg">Enlaces</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-sm text-gray-600 hover:text-pink-500 transition">
                  Inicio
                </Link>
              </li>

              {/* Si tu Home usa secciones (#servicios, #productos, #nosotros),
                  lo ideal es dejarlos como <a href="#..."> */}
              <li>
                <a href="#servicios" className="text-sm text-gray-600 hover:text-pink-500 transition">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#productos" className="text-sm text-gray-600 hover:text-pink-500 transition">
                  Productos
                </a>
              </li>
              <li>
                <a href="#nosotros" className="text-sm text-gray-600 hover:text-pink-500 transition">
                  ¿Quiénes somos?
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-sm text-gray-600 hover:text-pink-500 transition">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 text-lg">Contacto</h4>
            <ul className="space-y-3">
              <li className="text-sm text-gray-600">
                Av. Panamericana #123, Col. Centro, CDMX
              </li>
              <li className="text-sm text-gray-600">+52 (55) 1234-5678</li>
              <li className="text-sm text-gray-600">contacto@panamericana.com</li>
              <li className="text-sm text-gray-600">Lun - Sáb: 9:00 AM - 8:00 PM</li>
            </ul>
          </div>

          {/* Ubicación */}
          <div id="contacto">
            <h4 className="font-bold text-gray-900 mb-4 text-lg">Ubicación</h4>
            <div className="rounded-lg overflow-hidden border-2 border-pink-200 shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.661243308509!2d-99.16869032394012!3d19.427023740933507!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff35f5bd1563%3A0x6c366f0e2de02ff7!2sEl%20%C3%81ngel%20de%20la%20Independencia!5e0!3m2!1ses!2smx!4v1699998888888!5m2!1ses!2smx"
                width="100%"
                height="180"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Panamericana Estética"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="bg-pink-50 border-t border-pink-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              © 2026 Panamericana Estética. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/privacidad" className="text-sm text-gray-600 hover:text-pink-500 transition">
                Privacidad
              </Link>
              <Link to="/terminos" className="text-sm text-gray-600 hover:text-pink-500 transition">
                Términos
              </Link>
              <a href="#contacto" className="text-sm text-gray-600 hover:text-pink-500 transition">
                Contacto
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
