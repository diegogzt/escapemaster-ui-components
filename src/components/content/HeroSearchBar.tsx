import * as React from "react"
import { Search, MapPin, Users, Clock } from "lucide-react"
import { cn } from "../../lib/cn"
import { Button } from "../ui/Button"

interface HeroSearchBarProps extends React.HTMLAttributes<HTMLDivElement> {
  lang?: string
  onSearch?: (query: string) => void
  onLocationChange?: (location: string) => void
}

export const HeroSearchBar = React.forwardRef<HTMLDivElement, HeroSearchBarProps>(
  ({ className, lang = "es", onSearch, onLocationChange, ...props }, ref) => {
    const [query, setQuery] = React.useState("")
    const [location, setLocation] = React.useState("")

    const handleSearch = (e: React.FormEvent) => {
      e.preventDefault()
      onSearch?.(query)
    }

    return (
      <div
        ref={ref}
        className={cn(
          "bg-white rounded-2xl shadow-xl p-3 sm:p-4",
          className
        )}
        {...props}
      >
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 sm:gap-0">
          <div className="flex-1 flex items-center gap-2 px-3 py-2 sm:border-r border-tropical-primary/10">
            <Search className="w-5 h-5 text-tropical-primary shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === "es" ? "Escape room, tema..." : "Escape room, theme..."}
              className="flex-1 outline-none text-tropical-text placeholder:text-tropical-text/40 text-sm"
            />
          </div>
          <div className="flex-1 flex items-center gap-2 px-3 py-2 sm:border-r border-tropical-primary/10">
            <MapPin className="w-5 h-5 text-tropical-primary shrink-0" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder={lang === "es" ? "Ciudad o provincia..." : "City or province..."}
              className="flex-1 outline-none text-tropical-text placeholder:text-tropical-text/40 text-sm"
              onChangeCapture={(e) => onLocationChange?.(e.currentTarget.value)}
            />
          </div>
          <Button type="submit" variant="cta" className="h-11 px-6">
            {lang === "es" ? "Buscar" : "Search"}
          </Button>
        </form>
      </div>
    )
  }
)
HeroSearchBar.displayName = "HeroSearchBar"

export type { HeroSearchBarProps }