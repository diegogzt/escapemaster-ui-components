import * as React from "react"
import { cn } from "../../lib/cn"
import { useCMSAware } from "../../hooks/useCMSAware"
import { GameCard, type GameProps } from "./GameCard"

interface GameGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 2 | 3 | 4
  lang?: string
  games?: GameProps['game'][]
}

const gridClasses = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
}

const MOCK_GAMES_FOR_GRID: GameProps['game'][] = [
  {
    id: 'cms-grid-1',
    name: 'La Mansión Encantada',
    city: 'Madrid',
    players_min: 2,
    players_max: 6,
    duration: 60,
    difficulty: 4,
    price_min: 25,
    images: ['https://images.unsplash.com/photo-1566928532775-89a41e2c67da?w=600&h=400&fit=crop'],
    themes: [{ theme: { name: 'Terror', slug: 'terror' } }],
    rating: 4.8,
    reviews_count: 124,
    pricing_model: 'per_person',
  },
  {
    id: 'cms-grid-2',
    name: 'El Secreto del Faraón',
    city: 'Barcelona',
    players_min: 3,
    players_max: 8,
    duration: 75,
    difficulty: 3,
    price_min: 28,
    images: ['https://images.unsplash.com/photo-1576978085348-6d230e6c4a3a?w=600&h=400&fit=crop'],
    themes: [{ theme: { name: 'Aventura', slug: 'aventura' } }],
    rating: 4.6,
    reviews_count: 89,
    pricing_model: 'per_person',
  },
  {
    id: 'cms-grid-3',
    name: 'Misión Imposible',
    city: 'Valencia',
    players_min: 4,
    players_max: 10,
    duration: 90,
    difficulty: 5,
    price_min: 22,
    images: ['https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=400&fit=crop'],
    themes: [{ theme: { name: 'Sci-Fi', slug: 'sci-fi' } }],
    rating: 4.9,
    reviews_count: 203,
    pricing_model: 'per_person',
  },
  {
    id: 'cms-grid-4',
    name: 'El Misterio del Biblioteca',
    city: 'Sevilla',
    players_min: 2,
    players_max: 4,
    duration: 60,
    difficulty: 2,
    price_min: 20,
    images: ['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop'],
    themes: [{ theme: { name: 'Misterio', slug: 'misterio' } }],
    rating: 4.7,
    reviews_count: 156,
    pricing_model: 'per_person',
  },
  {
    id: 'cms-grid-5',
    name: 'Aventuras en el Espacio',
    city: 'Bilbao',
    players_min: 3,
    players_max: 6,
    duration: 75,
    difficulty: 4,
    price_min: 30,
    images: ['https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&h=400&fit=crop'],
    themes: [{ theme: { name: 'Sci-Fi', slug: 'sci-fi' } }],
    rating: 4.5,
    reviews_count: 78,
    pricing_model: 'per_person',
  },
  {
    id: 'cms-grid-6',
    name: 'La Isla del Tesoro',
    city: 'Málaga',
    players_min: 4,
    players_max: 8,
    duration: 90,
    difficulty: 3,
    price_min: 24,
    images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop'],
    themes: [{ theme: { name: 'Aventura', slug: 'aventura' } }],
    rating: 4.4,
    reviews_count: 92,
    pricing_model: 'per_person',
  },
];

export const GameGrid = React.forwardRef<HTMLDivElement, GameGridProps>(
  ({ className, columns = 3, lang = 'es', games, children, ...props }, ref) => {
    const { isCMSMode } = useCMSAware();

    const displayGames = games || (isCMSMode && !children ? MOCK_GAMES_FOR_GRID : []);

    return (
      <div
        ref={ref}
        className={cn(
          "grid gap-4 sm:gap-6",
          gridClasses[columns],
          className
        )}
        {...props}
      >
        {displayGames.length > 0
          ? displayGames.map((game, index) => game ? (
              <GameCard key={game.id || index} game={game} lang={lang} />
            ) : null)
          : children}
      </div>
    )
  }
)
GameGrid.displayName = "GameGrid"

export type { GameGridProps }