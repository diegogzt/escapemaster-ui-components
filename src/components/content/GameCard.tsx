import React from 'react';
import { MapPin, Users, Timer, Star, Heart } from 'lucide-react';
import { cn } from "../../lib/cn";
import { useCMSAware } from "../../hooks/useCMSAware";

export interface GameProps {
    game?: {
        id: string;
        name: string;
        city: string;
        players_min: number;
        players_max: number;
        duration: number;
        difficulty: string | number;
        price_min: number;
        images?: string[];
        themes?: string[] | { theme: { name: string, slug: string } }[];
        isVerified?: boolean;
        description?: string;
        rating?: number;
        reviews_count?: number;
        pricing_model?: 'per_person' | 'per_session';
    };
    lang?: string;
    className?: string;
}

const MOCK_GAMES = [
    {
        id: 'cms-preview-1',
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
        pricing_model: 'per_person' as const,
    },
    {
        id: 'cms-preview-2',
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
        pricing_model: 'per_person' as const,
    },
    {
        id: 'cms-preview-3',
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
        pricing_model: 'per_person' as const,
    },
];

function GameCardSkeleton() {
    return (
        <div className="animate-pulse">
            <div className="aspect-[4/3] rounded-xl bg-gray-200 mb-3" />
            <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
                <div className="h-3 bg-gray-200 rounded w-1/4" />
            </div>
        </div>
    );
}

function GameCardContent({ game, lang, className }: { game: GameProps['game']; lang: string; className?: string }) {
    const [liked, setLiked] = React.useState(false);

    if (!game) return <GameCardSkeleton />;

    return (
        <a href={`/${lang}/game/${game.id}`} className={cn("group block", className)}>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 mb-3">
                {game.images && game.images.length > 0 ? (
                    <img 
                        src={game.images[0]} 
                        alt={game.name} 
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" 
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100">
                        <svg className="w-10 h-10 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
                    </div>
                )}

                <button 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setLiked(!liked); }}
                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white hover:scale-110 transition-all shadow-sm z-10"
                    aria-label="Favorito"
                >
                    <Heart className={`w-4 h-4 ${liked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                </button>

                <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/50 backdrop-blur-sm hidden sm:block">
                    <div className="flex items-center gap-3 text-white text-xs font-medium">
                        <span className="flex items-center gap-1">
                            <Timer className="w-3.5 h-3.5" />
                            {game.duration > 0 ? `${game.duration} min` : '—'}
                        </span>
                        <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" />
                            {game.players_min === 0 && game.players_max === 0 ? '?' : `${game.players_min}-${game.players_max}`}
                        </span>
                        {game.themes?.slice(0, 2).map((t: any, i: number) => {
                            const label = typeof t === 'string' ? t : t?.theme?.name || t?.name || '';
                            return label ? (
                                <span key={i} className="bg-white/20 px-2 py-0.5 rounded-full capitalize">
                                    {label}
                                </span>
                            ) : null;
                        })}
                    </div>
                </div>
            </div>

            <div className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-[15px] text-tropical-text leading-snug line-clamp-1">
                        {game.name}
                    </h3>
                    <div className="flex items-center gap-1 shrink-0 mt-0.5">
                        <Star className="w-3.5 h-3.5 fill-current text-tropical-primary" />
                        <span className="text-sm font-medium text-tropical-text">{game.rating ? game.rating.toFixed(1) : '4.9'}</span>
                        {game.reviews_count ? <span className="text-xs text-tropical-text/40">({game.reviews_count})</span> : null}
                    </div>
                </div>
                <p className="text-sm text-tropical-text/60 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {game.city}
                </p>
                <p className="text-sm text-tropical-text/60 sm:hidden">
                    {game.duration > 0 ? `${game.duration} min` : ''} · {game.players_min}-{game.players_max} jug.
                </p>
                {game.price_min > 0 && (
                    <p className="text-sm text-tropical-text pt-1">
                        <span className="font-semibold">{game.price_min}€</span>
                        <span className="text-tropical-text/60 font-normal">
                            {game.pricing_model === 'per_session' ? ' / sesión' : ' / persona'}
                        </span>
                    </p>
                )}
            </div>
        </a>
    );
}

export const GameCard: React.FC<GameProps> = ({ game, lang = 'es', className }) => {
    const { isCMSMode, data, isLoading } = useCMSAware();

    if (isCMSMode && !game) {
        const mockGame = MOCK_GAMES[Math.floor(Math.random() * MOCK_GAMES.length)];
        return <GameCardContent game={mockGame} lang={lang} className={className} />;
    }

    if (!game) return <GameCardSkeleton />;

    return <GameCardContent game={game} lang={lang} className={className} />;
};