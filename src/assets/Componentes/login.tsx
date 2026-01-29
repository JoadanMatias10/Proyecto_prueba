import type React from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // ✅ Demo: usuario/clave de prueba (cámbialos luego por tu BD)
    const demoEmail = "admin@panamericana.com";
    const demoPass = "1234";

    if (email === demoEmail && pass === demoPass) {
      localStorage.setItem("auth", "true"); // guardo sesión
      navigate("/admin"); // entra al panel
    } else {
      setError("Correo o contraseña incorrectos.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-pink-100 p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-slate-900">Iniciar sesión</h1>
            <p className="text-pink-500 font-semibold text-lg mt-1">Panamericana</p>
            <p className="text-slate-500 text-sm mt-2">
              Ingresa con tu cuenta para acceder al panel
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-pink-200 bg-pink-50 px-4 py-3 text-sm text-pink-700">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold tracking-widest text-slate-700 uppercase mb-2">
                Correo electrónico
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="w-full rounded-xl border border-pink-100 bg-pink-50/40 px-4 py-3 text-sm
                           focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold tracking-widest text-slate-700 uppercase mb-2">
                Contraseña
              </label>
              <input
                type="password"
                required
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-pink-100 bg-pink-50/40 px-4 py-3 text-sm
                           focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
              />

              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  className="text-xs font-semibold text-pink-600 hover:text-pink-700"
                  onClick={() => alert("Aquí luego pones recuperación de contraseña")}
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500
                         py-3 font-bold text-white shadow-md hover:opacity-95 transition"
            >
              Entrar
            </button>

            <div className="text-center text-sm text-slate-500">
              <Link to="/" className="font-semibold text-pink-600 hover:text-pink-700">
                Volver al Home
              </Link>
            </div>

            <p className="text-xs text-center text-slate-400 mt-2">
              Demo: admin@panamericana.com | 1234
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
