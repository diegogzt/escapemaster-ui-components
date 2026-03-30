import * as React from "react"
import { Filter, SlidersHorizontal, X } from "lucide-react"
import { cn } from "../../lib/cn"
import { Button } from "../ui/Button"
import { Badge } from "../ui/Badge"
import { useCMSAware } from "../../hooks/useCMSAware"

interface FilterOption {
  label: string
  value: string
}

interface AdvancedFiltersProps extends React.HTMLAttributes<HTMLDivElement> {
  lang?: string
  onApply?: (filters: FilterState) => void
}

interface FilterState {
  city: string
  theme: string[]
  difficulty: string[]
  priceRange: [number, number]
  duration: number | null
}

const CMS_THEMES: FilterOption[] = [
  { label: "Terror", value: "terror" },
  { label: "Aventura", value: "aventura" },
  { label: "Misterio", value: "misterio" },
  { label: "Sci-Fi", value: "sci-fi" },
  { label: "Comedia", value: "comedia" },
  { label: "Histórico", value: "historico" },
  { label: "Infantil", value: "infantil" },
]

export const AdvancedFilters = React.forwardRef<HTMLDivElement, AdvancedFiltersProps>(
  ({ className, lang = "es", onApply, ...props }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false)
    const [filters, setFilters] = React.useState<FilterState>({
      city: "",
      theme: [],
      difficulty: [],
      priceRange: [0, 200],
      duration: null
    })
    const { isCMSMode } = useCMSAware()

    const themes: FilterOption[] = isCMSMode
      ? CMS_THEMES
      : [
          { label: lang === "es" ? "Terror" : "Horror", value: "terror" },
          { label: lang === "es" ? "Aventura" : "Adventure", value: "aventura" },
          { label: lang === "es" ? "Misterio" : "Mystery", value: "misterio" },
          { label: lang === "es" ? "Sci-Fi" : "Sci-Fi", value: "sci-fi" },
          { label: lang === "es" ? "Comedia" : "Comedy", value: "comedia" },
        ]

    const difficulties: FilterOption[] = [
      { label: "1-2", value: "easy" },
      { label: "3-4", value: "medium" },
      { label: "5-6", value: "hard" },
      { label: "7+", value: "extreme" },
    ]

    const handleApply = () => {
      onApply?.(filters)
      setIsOpen(false)
    }

    const handleReset = () => {
      setFilters({
        city: "",
        theme: [],
        difficulty: [],
        priceRange: [0, 200],
        duration: null
      })
    }

    const toggleArrayFilter = (key: keyof Pick<FilterState, "theme" | "difficulty">, value: string) => {
      setFilters(prev => ({
        ...prev,
        [key]: prev[key].includes(value)
          ? prev[key].filter((v) => v !== value)
          : [...prev[key], value]
      }))
    }

    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <Button
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2"
        >
          <SlidersHorizontal className="w-4 h-4" />
          {lang === "es" ? "Filtros" : "Filters"}
          {(filters.theme.length > 0 || filters.difficulty.length > 0) && (
            <Badge variant="tropical" className="ml-1">
              {filters.theme.length + filters.difficulty.length}
            </Badge>
          )}
        </Button>

        {isOpen && (
          <div className="mt-4 p-4 bg-white rounded-xl shadow-lg border border-tropical-primary/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-tropical-text">
                {lang === "es" ? "Filtros avanzados" : "Advanced filters"}
              </h3>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-tropical-primary/10 rounded">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-tropical-text mb-2">
                  {lang === "es" ? "Temática" : "Theme"}
                </label>
                <div className="flex flex-wrap gap-2">
                  {themes.map((theme) => (
                    <button
                      key={theme.value}
                      onClick={() => toggleArrayFilter("theme", theme.value)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-sm transition-colors",
                        filters.theme.includes(theme.value)
                          ? "bg-tropical-primary text-white"
                          : "bg-tropical-card text-tropical-text hover:bg-tropical-primary/20"
                      )}
                    >
                      {theme.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-tropical-text mb-2">
                  {lang === "es" ? "Dificultad" : "Difficulty"}
                </label>
                <div className="flex flex-wrap gap-2">
                  {difficulties.map((diff) => (
                    <button
                      key={diff.value}
                      onClick={() => toggleArrayFilter("difficulty", diff.value)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-sm transition-colors",
                        filters.difficulty.includes(diff.value)
                          ? "bg-tropical-primary text-white"
                          : "bg-tropical-card text-tropical-text hover:bg-tropical-primary/20"
                      )}
                    >
                      {diff.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-tropical-text mb-2">
                  {lang === "es" ? "Ciudad" : "City"}
                </label>
                <input
                  type="text"
                  value={filters.city}
                  onChange={(e) => setFilters(prev => ({ ...prev, city: e.target.value }))}
                  placeholder={lang === "es" ? "Ej: Madrid" : "E.g: London"}
                  className="w-full px-3 py-2 rounded-lg border border-tropical-primary/20 focus:border-tropical-primary focus:outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="ghost" onClick={handleReset} className="flex-1">
                  {lang === "es" ? "Resetear" : "Reset"}
                </Button>
                <Button variant="default" onClick={handleApply} className="flex-1">
                  {lang === "es" ? "Aplicar" : "Apply"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }
)
AdvancedFilters.displayName = "AdvancedFilters"

export type { AdvancedFiltersProps, FilterState }