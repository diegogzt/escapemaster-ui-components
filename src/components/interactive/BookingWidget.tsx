import * as React from "react"
import { Calendar, Clock, Users, CreditCard, Check } from "lucide-react"
import { cn } from "../../lib/cn"
import { Button } from "../ui/Button"
import { Badge } from "../ui/Badge"

interface TimeSlot {
  time: string
  available: boolean
}

interface BookingWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  lang?: string
  room?: {
    id: string
    name: string
    price: number
    duration: number
    maxPlayers: number
    minPlayers: number
  }
  onBook?: (data: { date: string; time: string; players: number }) => void
}

export const BookingWidget = React.forwardRef<HTMLDivElement, BookingWidgetProps>(
  ({ className, lang = "es", room, onBook, ...props }, ref) => {
    const [selectedDate, setSelectedDate] = React.useState<string>("")
    const [selectedTime, setSelectedTime] = React.useState<string>("")
    const [players, setPlayers] = React.useState<number>(room?.minPlayers || 2)
    const [step, setStep] = React.useState<1 | 2 | 3>(1)

    const today = new Date()
    const dates = Array.from({ length: 14 }, (_, i) => {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      return {
        value: date.toISOString().split("T")[0],
        label: date.toLocaleDateString(lang === "es" ? "es-ES" : "en-GB", { weekday: "short", day: "numeric" })
      }
    })

    const times: TimeSlot[] = [
      { time: "10:00", available: true },
      { time: "11:30", available: true },
      { time: "13:00", available: false },
      { time: "14:30", available: true },
      { time: "16:00", available: true },
      { time: "17:30", available: true },
      { time: "19:00", available: false },
      { time: "20:30", available: true },
    ]

    const handleBook = () => {
      if (selectedDate && selectedTime) {
        onBook?.({ date: selectedDate, time: selectedTime, players })
      }
    }

    return (
      <div
        ref={ref}
        className={cn("bg-white rounded-2xl shadow-lg p-5 border border-tropical-primary/10", className)}
        {...props}
      >
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-lg font-bold text-tropical-text">
            {lang === "es" ? "Reservar" : "Book"}
          </h3>
          {room && (
            <p className="text-2xl font-bold text-tropical-primary">
              {room.price}€
              <span className="text-sm font-normal text-tropical-text/60">
                {lang === "es" ? " / persona" : " / person"}
              </span>
            </p>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-tropical-text mb-2">
              <Calendar className="w-4 h-4 text-tropical-primary" />
              {lang === "es" ? "Fecha" : "Date"}
            </label>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {dates.map((date) => (
                <button
                  key={date.value}
                  onClick={() => {
                    setSelectedDate(date.value)
                    setStep(2)
                  }}
                  className={cn(
                    "flex-shrink-0 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    selectedDate === date.value
                      ? "bg-tropical-primary text-white"
                      : "bg-tropical-card text-tropical-text hover:bg-tropical-primary/20"
                  )}
                >
                  {date.label}
                </button>
              ))}
            </div>
          </div>

          {selectedDate && (
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-tropical-text mb-2">
                <Clock className="w-4 h-4 text-tropical-primary" />
                {lang === "es" ? "Hora" : "Time"}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {times.map((slot) => (
                  <button
                    key={slot.time}
                    onClick={() => slot.available && setSelectedTime(slot.time)}
                    disabled={!slot.available}
                    className={cn(
                      "px-2 py-2 rounded-lg text-sm font-medium transition-colors",
                      selectedTime === slot.time
                        ? "bg-tropical-primary text-white"
                        : slot.available
                        ? "bg-tropical-card text-tropical-text hover:bg-tropical-primary/20"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    )}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedTime && (
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-tropical-text mb-2">
                <Users className="w-4 h-4 text-tropical-primary" />
                {lang === "es" ? "Jugadores" : "Players"}
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setPlayers(p => Math.max(room?.minPlayers || 1, p - 1))}
                  className="w-10 h-10 rounded-lg bg-tropical-card text-tropical-text font-bold hover:bg-tropical-primary/20 transition-colors"
                >
                  -
                </button>
                <span className="text-xl font-bold text-tropical-text w-12 text-center">{players}</span>
                <button
                  onClick={() => setPlayers(p => Math.min(room?.maxPlayers || 10, p + 1))}
                  className="w-10 h-10 rounded-lg bg-tropical-card text-tropical-text font-bold hover:bg-tropical-primary/20 transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {selectedDate && selectedTime && room && (
            <div className="pt-4 border-t border-tropical-primary/10">
              <div className="flex justify-between text-sm mb-4">
                <span className="text-tropical-text/60">
                  {room.price}€ × {players} {lang === "es" ? "personas" : "players"}
                </span>
                <span className="font-bold text-tropical-text">
                  {room.price * players}€
                </span>
              </div>
              <Button variant="cta" className="w-full" onClick={handleBook}>
                <CreditCard className="w-4 h-4 mr-2" />
                {lang === "es" ? "Continuar al pago" : "Continue to payment"}
              </Button>
            </div>
          )}
        </div>
      </div>
    )
  }
)
BookingWidget.displayName = "BookingWidget"

export type { BookingWidgetProps }