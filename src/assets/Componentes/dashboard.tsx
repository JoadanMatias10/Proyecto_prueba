export default function DashboardPage() {
  return (
    <div className="bg-pink-50 rounded-2xl border border-pink-100 p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard administrador</h1>
        <p className="text-slate-600">Resumen general del negocio</p>
        <div className="mt-4 h-1 w-24 rounded-full bg-pink-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Citas de hoy */}
        <div className="bg-white rounded-2xl border border-pink-200 p-6 shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Citas de hoy</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Confirmadas</span>
              <span className="font-semibold text-pink-600">8</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Pendientes</span>
              <span className="font-semibold text-amber-600">2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Canceladas</span>
              <span className="font-semibold text-red-500">1</span>
            </div>
          </div>
        </div>

        {/* Servicios más solicitados */}
        <div className="bg-white rounded-2xl border border-pink-200 p-6 shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Servicios más solicitados</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Corte de cabello</span>
              <span className="font-semibold text-pink-600">25</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Tinte completo</span>
              <span className="font-semibold text-pink-600">18</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Lifting de pestañas</span>
              <span className="font-semibold text-pink-600">8</span>
            </div>
          </div>
        </div>

        {/* Ventas del mes */}
        <div className="bg-white rounded-2xl border border-pink-200 p-6 shadow-sm hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Ventas del mes</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Servicios</span>
              <span className="font-semibold text-emerald-600">$18,500</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Productos</span>
              <span className="font-semibold text-emerald-600">$5,200</span>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 p-3">
              <span className="text-slate-700 font-medium">Total</span>
              <span className="text-lg font-bold text-emerald-700">$23,700</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
