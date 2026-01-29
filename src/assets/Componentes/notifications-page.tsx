import { Check, Eye } from "lucide-react";

export function NotificationsPage() {
  const notifications = [
    {
      id: 1,
      type: "Nueva cita agendada",
      title: "Nueva cita agendada",
      message: "16:00 - Laurán Salvador - Ubicado.",
      time: "16:00",
      read: false,
    },
    {
      id: 2,
      type: "Cita reprogramada",
      title: "Cita reprogramada",
      message: "Juan Pérez ahora 18:00 (Antes 17:00).",
      time: "18:00",
      read: false,
    },
    {
      id: 3,
      type: "Cita cancelada",
      title: "Cita cancelada",
      message: "Ana Torres - Tratamiento facial 15:00.",
      time: "15:00",
      read: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Logo */}
      <div className="border-b border-secondary bg-card">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Logo Image */}
            <div className="w-16 h-16">
              <img
                src="/logo-panamericana.png"
                alt="Panamericana Estética"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Estética Panamericana</h1>
              <p className="text-sm text-muted-foreground">Módulo Estilista</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Mi día
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Mi agenda
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Mis servicios
            </a>
            <a
              href="/notifications"
              className="text-sm font-semibold text-primary border-b-2 border-primary pb-1"
            >
              Notificaciones
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Mi perfil
            </a>
            <button className="px-4 py-2 text-sm font-medium text-foreground bg-secondary rounded hover:bg-accent transition">
              Salir
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Title Section */}
        <div className="mb-8">
          <div className="border-b-2 border-primary pb-4 mb-6">
            <h2 className="text-3xl font-bold text-foreground mb-2">Notificaciones</h2>
            <p className="text-sm text-muted-foreground">
              Nuevas citas, cambios y cancelaciones.
            </p>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="bg-card border border-secondary rounded-lg p-6 hover:bg-secondary/50 transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="inline-block mb-2">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded ${
                        notification.type === "Nueva cita agendada"
                          ? "bg-primary/10 text-primary"
                          : notification.type === "Cita reprogramada"
                          ? "bg-accent/10 text-accent"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {notification.type}
                    </span>
                  </div>

                  <h3 className="font-semibold text-foreground mb-1">
                    {notification.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {notification.message}
                  </p>
                </div>

                <div className="ml-6 text-right">
                  <p className="text-xs text-muted-foreground mb-3">
                    {notification.time}
                  </p>
                  <div className="flex items-center gap-2">
                    <button className="text-xs font-semibold text-primary hover:text-accent transition">
                      Ver cita
                    </button>
                    <span className="text-muted-foreground">·</span>
                    <button className="text-xs font-semibold text-primary hover:text-accent transition flex items-center gap-1">
                      {notification.read ? (
                        <>
                          <Check className="w-3 h-3" />
                          Leída
                        </>
                      ) : (
                        <>
                          <Eye className="w-3 h-3" />
                          Marcar como leída
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center">
          <p className="text-xs text-muted-foreground">
            © 2025 Estética Panamericana - Módulo Estilista
          </p>
        </div>
      </footer>
    </div>
  );
}
