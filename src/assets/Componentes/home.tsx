import React from "react";
import { Link } from "react-router-dom";
import Footer from "./footer"; // ✅ Footer grande (público)

/** Botón simple para no depender de shadcn */
type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
};

function Button({ variant = "default", className = "", ...props }: BtnProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg font-semibold transition focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";
  const styles = variant === "outline" ? "border-2 bg-transparent" : "";
  return <button className={`${base} ${styles} ${className}`} {...props} />;
}

export default function Home() {
  return (
    <div style={{ backgroundColor: "var(--bg-primary)" }}>
      <header
        className="border-b sticky top-0 z-50"
        style={{
          backgroundColor: "var(--bg-secondary)",
          borderColor: "var(--border-color)",
        }}
      >
        <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo-panamericana.png"
              alt="Panamericana Estética"
              width={45}
              height={45}
              className="object-contain"
            />
            <div>
              <h1 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>
                Estética Panamericana
              </h1>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Belleza & Bienestar
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#inicio" className="transition" style={{ color: "var(--text-secondary)" }}>
              Inicio
            </a>
            <a href="#servicios" className="transition" style={{ color: "var(--text-secondary)" }}>
              Servicios
            </a>
            <a href="#productos" className="transition" style={{ color: "var(--text-secondary)" }}>
              Productos
            </a>
            <a href="#nosotros" className="transition" style={{ color: "var(--text-secondary)" }}>
              ¿Quiénes somos?
            </a>
          </div>

          {/* ✅ Botones */}
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button
                variant="outline"
                className="text-sm h-9 px-4"
                style={{
                  borderColor: "var(--button-primary)",
                  color: "var(--button-primary)",
                  backgroundColor: "transparent",
                }}
              >
                Entrar
              </Button>
            </Link>

            {/* Si no tienes /register todavía, cámbialo a /login */}
            <Link to="/registro">
              <Button
                className="text-sm h-9 px-4 text-white"
                style={{ backgroundColor: "var(--button-primary)" }}
              >
                Crear cuenta
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="inicio" className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
              Renueva tu estilo
            </h2>
            <p className="text-lg mb-8" style={{ color: "var(--text-secondary)" }}>
              Agenda un corte con nuestros estilistas y descubre la línea profesional AVYNA.
            </p>

            <div className="flex gap-4 flex-wrap">
              {/* ✅ público => manda a login */}
              <Link to="/login">
                <Button
                  className="px-8 py-4 text-white font-semibold rounded-lg"
                  style={{ backgroundColor: "var(--text-primary)" }}
                >
                  Agendar cita
                </Button>
              </Link>

              <a href="#productos">
                <Button
                  variant="outline"
                  className="px-8 py-4 font-semibold border-2 rounded-lg"
                  style={{
                    borderColor: "var(--pink-medium)",
                    color: "var(--text-primary)",
                    backgroundColor: "var(--bg-tertiary)",
                  }}
                >
                  Ver catálogo AVYNA
                </Button>
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg" style={{ backgroundColor: "var(--bg-tertiary)" }}>
            <img
              src="/mujer-cabello-profesional-estilista.jpg"
              alt="Servicio de corte profesional"
              className="w-full h-[360px] md:h-[420px] object-cover"
            />
          </div>
        </div>
      </section>

      <div
        style={{
          borderTop: `3px solid var(--accent-line)`,
          maxWidth: "400px",
          margin: "0 auto 3rem",
        }}
      />

      {/* PRODUCTOS */}
      <section id="productos" className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-12">
          <h3 className="text-3xl font-bold" style={{ color: "var(--text-primary)" }}>
            Cortes de cabello
          </h3>
          <button className="text-sm font-semibold flex items-center gap-2" style={{ color: "var(--button-primary)" }}>
            Todos <span>▼</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { img: "/corte-moderno-cabello-mujer.jpg", title: "Corte en capas", time: "45–60 min", price: "$250" },
            { img: "/cabello-largo-liso-profesional.jpg", title: "Corte de cabello recto", time: "30–45 min", price: "$200" },
            { img: "/corte-texturizado-mujer-moderna.jpg", title: "Bob texturizado", time: "45–60 min", price: "$280" },
            { img: "/corte-pixie-elegante-mujer.jpg", title: "Corte pixie", time: "25–35 min", price: "$160" },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-xl overflow-hidden shadow-md"
              style={{ backgroundColor: "var(--bg-secondary)" }}
            >
              <img src={c.img} alt={c.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold mb-1" style={{ color: "var(--text-primary)" }}>
                  {c.title}
                </h4>
                <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>
                  {c.time}
                </p>
                <p className="text-lg font-bold mb-4" style={{ color: "var(--button-primary)" }}>
                  {c.price}
                </p>

                {/* ✅ público => manda a login */}
                <Link to="/login">
                  <Button className="w-full text-white font-semibold py-2" style={{ backgroundColor: "var(--text-primary)" }}>
                    Agendar
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="max-w-7xl mx-auto px-4 pb-10">
        <div className="rounded-2xl p-6 md:p-8" style={{ backgroundColor: "var(--bg-tertiary)" }}>
          <h3 className="text-2xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
            Servicios
          </h3>
          <p style={{ color: "var(--text-secondary)" }}>
            Corte, color, tratamientos, peinados, pestañas… (aquí luego puedes poner cards o un catálogo).
          </p>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="max-w-7xl mx-auto px-4 pb-16">
        <div
          className="rounded-2xl p-6 md:p-8 border"
          style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}
        >
          <h3 className="text-2xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
            ¿Quiénes somos?
          </h3>
          <p style={{ color: "var(--text-secondary)" }}>
            Estética Panamericana: belleza, bienestar y confianza. Nuestro equipo está listo para atenderte con calidad profesional.
          </p>
        </div>
      </section>

      {/* ✅ Footer grande público */}
      <Footer />
    </div>
  );
}
