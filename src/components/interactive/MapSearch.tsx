import * as React from "react"
import { MapPin, Navigation, ZoomIn, ZoomOut } from "lucide-react"
import { cn } from "../../lib/cn"
import { Button } from "../ui/Button"

interface MapMarker {
  id: string
  name: string
  lat: number
  lng: number
  city: string
  price?: number
  rating?: number
}

interface MapSearchProps extends React.HTMLAttributes<HTMLDivElement> {
  lang?: string
  markers?: MapMarker[]
  center?: [number, number]
  zoom?: number
  onMarkerClick?: (marker: MapMarker) => void
}

export const MapSearch = React.forwardRef<HTMLDivElement, MapSearchProps>(
  ({ className, lang = "es", markers = [], center = [40.4168, -3.7038], zoom = 12, onMarkerClick, ...props }, ref) => {
    const mapRef = React.useRef<HTMLDivElement>(null)
    const [mapZoom, setMapZoom] = React.useState(zoom)
    const [selectedMarker, setSelectedMarker] = React.useState<string | null>(null)

    const defaultMarkers: MapMarker[] = markers.length > 0 ? markers : [
      { id: "1", name: "Escape Room Madrid Centro", lat: 40.4168, lng: -3.7038, city: "Madrid", price: 25, rating: 4.8 },
      { id: "2", name: "Adventure Escape", lat: 40.4298, lng: -3.6898, city: "Madrid", price: 22, rating: 4.6 },
      { id: "3", name: "Mystery Rooms", lat: 40.4088, lng: -3.7158, city: "Madrid", price: 28, rating: 4.9 },
    ]

    const handleZoomIn = () => setMapZoom(z => Math.min(z + 2, 18))
    const handleZoomOut = () => setMapZoom(z => Math.max(z - 2, 5))

    return (
      <div
        ref={ref}
        className={cn("relative w-full h-full min-h-[400px] bg-tropical-card rounded-2xl overflow-hidden", className)}
        {...props}
      >
        <div ref={mapRef} className="absolute inset-0 bg-gradient-to-br from-tropical-secondary/20 to-tropical-primary/20">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              radial-gradient(circle at 30% 40%, rgba(77, 184, 168, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(0, 151, 178, 0.1) 0%, transparent 50%)
            `
          }} />
          
          {defaultMarkers.map((marker) => (
            <button
              key={marker.id}
              onClick={() => {
                setSelectedMarker(marker.id)
                onMarkerClick?.(marker)
              }}
              className={cn(
                "absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200",
                selectedMarker === marker.id ? "z-20 scale-110" : "z-10 hover:scale-105"
              )}
              style={{
                left: `${30 + (marker.lng + 3.7) * 100}%`,
                top: `${50 - (marker.lat - 40.4) * 200}%`
              }}
            >
              <div
                className={cn(
                  "px-3 py-1.5 rounded-full shadow-lg text-sm font-bold whitespace-nowrap",
                  selectedMarker === marker.id
                    ? "bg-tropical-primary text-white"
                    : "bg-white text-tropical-text hover:bg-tropical-primary hover:text-white"
                )}
              >
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {marker.price}€
                </span>
              </div>
            </button>
          ))}

          <div className="absolute bottom-4 left-4 right-4 flex justify-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg flex items-center gap-3">
              <Navigation className="w-4 h-4 text-tropical-primary" />
              <span className="text-sm text-tropical-text font-medium">
                {lang === "es" ? "Arrastra para mover el mapa" : "Drag to move the map"}
              </span>
            </div>
          </div>
        </div>

        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <Button variant="default" size="icon" onClick={handleZoomIn} className="bg-white text-tropical-text hover:bg-tropical-primary hover:text-white">
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="default" size="icon" onClick={handleZoomOut} className="bg-white text-tropical-text hover:bg-tropical-primary hover:text-white">
            <ZoomOut className="w-4 h-4" />
          </Button>
        </div>

        {selectedMarker && (
          <div className="absolute bottom-20 left-4 right-4 bg-white rounded-xl shadow-lg p-4 animate-slide-up">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-bold text-tropical-text">
                  {defaultMarkers.find(m => m.id === selectedMarker)?.name}
                </h4>
                <p className="text-sm text-tropical-text/60">
                  {defaultMarkers.find(m => m.id === selectedMarker)?.city}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-tropical-primary">
                  {defaultMarkers.find(m => m.id === selectedMarker)?.price}€
                </p>
                <p className="text-xs text-tropical-text/60">
                  {defaultMarkers.find(m => m.id === selectedMarker)?.rating} ★
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }
)
MapSearch.displayName = "MapSearch"

export type { MapSearchProps, MapMarker }