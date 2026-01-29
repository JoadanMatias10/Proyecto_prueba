
"use client"

export function AppointmentTable() {
  const appointments = [
    {
      id: 1,
      date: "20/10/2025",
      time: "17:00",
      service: "Corte de cabello",
      aesthetician: "Amy",
      status: "RESERVADA",
      statusColor: "bg-yellow-100",
      statusText: "text-yellow-800",
    },
    {
      id: 2,
      date: "26/10/2025",
      time: "10:30",
      service: "Tinte completo",
      aesthetician: "Liah",
      status: "COMPLETADA",
      statusColor: "bg-yellow-100",
      statusText: "text-yellow-800",
    },
  ]

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">FECHA</th>
            <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">HORA</th>
            <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">SERVICIO</th>
            <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">ESTÉTICA</th>
            <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">ESTADO</th>
            <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appointment) => (
            <tr key={appointment.id} className="border-b border-border hover:bg-secondary/30 transition">
              <td className="py-4 px-4 text-foreground text-sm">{appointment.date}</td>
              <td className="py-4 px-4 text-foreground text-sm">{appointment.time}</td>
              <td className="py-4 px-4 text-foreground text-sm">{appointment.service}</td>
              <td className="py-4 px-4 text-foreground text-sm">{appointment.aesthetician}</td>
              <td className="py-4 px-4">
                <span
                  className={`inline-block px-3 py-1 rounded-md text-xs font-semibold ${appointment.statusColor} ${appointment.statusText}`}
                >
                  {appointment.status}
                </span>
              </td>
              <td className="py-4 px-4">
                <a href="#" className="text-primary hover:text-accent font-medium text-sm transition">
                  ver cita
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
