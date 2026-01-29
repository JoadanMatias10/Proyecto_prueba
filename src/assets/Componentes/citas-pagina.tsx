import { AppointmentTable } from "./Table-Appointment";

export function CitasPagina() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Mis citas</h1>
        <button className="bg-pink-500 hover:bg-pink-400 text-white font-semibold px-6 py-2 rounded-md transition">
          AGENDAR NUEVA CITA
        </button>
      </div>

      <div className="bg-white border-0 shadow-sm rounded-lg">
        <div className="p-6">
          <AppointmentTable />
        </div>
      </div>
    </div>
  );
}

export default CitasPagina;