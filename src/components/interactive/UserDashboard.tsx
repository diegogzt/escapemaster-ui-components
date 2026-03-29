import * as React from "react"
import { Heart, Calendar, Clock, CreditCard, ChevronRight, User, Settings, LogOut } from "lucide-react"
import { cn } from "../../lib/cn"
import { Button } from "../ui/Button"
import { Badge } from "../ui/Badge"

interface Booking {
  id: string
  roomName: string
  date: string
  time: string
  status: "upcoming" | "completed" | "cancelled"
}

interface UserDashboardProps extends React.HTMLAttributes<HTMLDivElement> {
  lang?: string
  user?: {
    name?: string
    email?: string
    avatar?: string
  }
  bookings?: Booking[]
  favoritesCount?: number
  onLogout?: () => void
}

export const UserDashboard = React.forwardRef<HTMLDivElement, UserDashboardProps>(
  ({ className, lang = "es", user, bookings = [], favoritesCount = 0, onLogout, ...props }, ref) => {
    const [activeTab, setActiveTab] = React.useState<"bookings" | "favorites" | "settings">("bookings")

    const defaultBookings: Booking[] = bookings.length > 0 ? bookings : [
      {
        id: "1",
        roomName: lang === "es" ? "La Mansión Encantada" : "The Haunted Mansion",
        date: "2026-04-15",
        time: "18:00",
        status: "upcoming"
      },
      {
        id: "2",
        roomName: lang === "es" ? "El Secreto del Faraón" : "The Pharaoh's Secret",
        date: "2026-03-20",
        time: "16:30",
        status: "completed"
      }
    ]

    const tabs = [
      { id: "bookings" as const, label: lang === "es" ? "Reservas" : "Bookings", icon: Calendar },
      { id: "favorites" as const, label: lang === "es" ? "Favoritos" : "Favorites", icon: Heart },
      { id: "settings" as const, label: lang === "es" ? "Ajustes" : "Settings", icon: Settings },
    ]

    return (
      <div ref={ref} className={cn("bg-white rounded-2xl shadow-lg overflow-hidden", className)} {...props}>
        <div className="bg-gradient-to-r from-tropical-primary to-tropical-secondary p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name || ""} className="w-full h-full rounded-full object-cover" />
              ) : (
                <User className="w-8 h-8 text-white" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{user?.name || (lang === "es" ? "Usuario" : "User")}</h2>
              <p className="text-white/70 text-sm">{user?.email || "email@example.com"}</p>
            </div>
          </div>
        </div>

        <div className="flex border-b border-tropical-primary/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors",
                activeTab === tab.id
                  ? "text-tropical-primary border-b-2 border-tropical-primary"
                  : "text-tropical-text/60 hover:text-tropical-text"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {tab.id === "favorites" && favoritesCount > 0 && (
                <Badge variant="tropical" className="ml-1">{favoritesCount}</Badge>
              )}
            </button>
          ))}
        </div>

        <div className="p-4">
          {activeTab === "bookings" && (
            <div className="space-y-3">
              {defaultBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      booking.status === "upcoming" ? "bg-tropical-primary/20" :
                      booking.status === "completed" ? "bg-green-100" : "bg-red-100"
                    )}>
                      <Calendar className={cn(
                        "w-5 h-5",
                        booking.status === "upcoming" ? "text-tropical-primary" :
                        booking.status === "completed" ? "text-green-600" : "text-red-600"
                      )} />
                    </div>
                    <div>
                      <p className="font-medium text-tropical-text">{booking.roomName}</p>
                      <p className="text-xs text-tropical-text/60">
                        {booking.date} • {booking.time}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      booking.status === "upcoming" ? "tropical" :
                      booking.status === "completed" ? "success" : "destructive"
                    }
                  >
                    {booking.status === "upcoming" ? (lang === "es" ? "Próxima" : "Upcoming") :
                     booking.status === "completed" ? (lang === "es" ? "Completada" : "Completed") :
                     (lang === "es" ? "Cancelada" : "Cancelled")}
                  </Badge>
                </div>
              ))}
              <Button variant="ghost" className="w-full justify-between">
                {lang === "es" ? "Ver todas las reservas" : "View all bookings"}
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}

          {activeTab === "favorites" && (
            <div className="text-center py-8">
              <Heart className="w-12 h-12 text-tropical-primary/40 mx-auto mb-3" />
              <p className="text-tropical-text/60">
                {favoritesCount > 0
                  ? (lang === "es" ? `${favoritesCount} salas favoritas` : `${favoritesCount} favorite rooms`)
                  : (lang === "es" ? "Aún no tienes favoritos" : "No favorites yet")}
              </p>
              <Button variant="outline" className="mt-4">
                {lang === "es" ? "Explorar salas" : "Explore rooms"}
              </Button>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors">
                <span className="text-tropical-text">{lang === "es" ? "Editar perfil" : "Edit profile"}</span>
                <ChevronRight className="w-4 h-4 text-tropical-text/40" />
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors">
                <span className="text-tropical-text">{lang === "es" ? "Notificaciones" : "Notifications"}</span>
                <ChevronRight className="w-4 h-4 text-tropical-text/40" />
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors">
                <span className="text-tropical-text">{lang === "es" ? "Métodos de pago" : "Payment methods"}</span>
                <ChevronRight className="w-4 h-4 text-tropical-text/40" />
              </button>
              <div className="pt-4 border-t border-tropical-primary/10">
                <Button variant="ghost" onClick={onLogout} className="w-full text-red-500 hover:text-red-600 hover:bg-red-50">
                  <LogOut className="w-4 h-4 mr-2" />
                  {lang === "es" ? "Cerrar sesión" : "Logout"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }
)
UserDashboard.displayName = "UserDashboard"

export type { UserDashboardProps }