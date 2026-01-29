import { useState } from "react";

export function Reservas() {
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Cita reservada:", { service, date, time, notes });
  };

  const timeOptions = Array.from({ length: 24 }, (_, i) => {
    const hour = String(i).padStart(2, "0");
    return [`${hour}:00`, `${hour}:30`];
  }).flat();

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-white border-0 shadow-lg rounded-lg">
        <div className="p-8">
          {/* Título */}
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reserva tu Cita</h1>
          <p className="text-gray-600 mb-8">
            Selecciona un servicio, fecha y hora para tu cita de belleza
          </p>

          <form onSubmit={handleConfirm} className="space-y-6">
            {/* Selección de Servicio */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">SERVICIO</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-2 border border-pink-200 rounded-md bg-white text-gray-900 focus:ring-2 focus:ring-pink-500 focus:outline-none"
              >
                <option value="">Elige un servicio</option>
                <option value="facial">Tratamiento Facial</option>
                <option value="limpieza">Limpieza Profunda</option>
                <option value="masaje">Masaje Relajante</option>
                <option value="peeling">Peeling Químico</option>
                <option value="hidratacion">Hidratación Intensiva</option>
              </select>
            </div>

            {/* Fecha y Hora */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">FECHA</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 border border-pink-200 rounded-md bg-white text-gray-900 focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">HORA</label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3 py-2 border border-pink-200 rounded-md bg-white text-gray-900 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                >
                  <option value="">--:--</option>
                  {timeOptions.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Notas Opcionales */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">NOTAS OPCIONALES</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Cuéntanos si tienes alergias, sensibilidades o preferencias especiales..."
                className="w-full px-4 py-3 border border-pink-200 rounded-md bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-pink-500 focus:outline-none resize-none"
                rows={4}
              />
            </div>

            {/* Botones */}
            <div className="flex gap-3 pt-6">
              <button
                type="submit"
                className="flex-1 bg-pink-500 hover:bg-pink-400 text-white font-semibold py-2 rounded-md transition"
              >
                CONFIRMAR
              </button>
              <button
                type="button"
                className="px-6 text-gray-900 border border-pink-200 hover:bg-pink-50 transition rounded-md bg-transparent"
              >
                CANCELAR
              </button>
            </div>

            {/* Texto Legal */}
            <p className="text-xs text-gray-500 text-center pt-4">
              Confirmas tu cita según nuestros términos y condiciones. Tu privacidad es importante para nosotros.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Reservas;