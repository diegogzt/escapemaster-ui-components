import * as React from 'react';
import React__default from 'react';

interface GameProps {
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
        themes?: string[] | {
            theme: {
                name: string;
                slug: string;
            };
        }[];
        isVerified?: boolean;
        description?: string;
        rating?: number;
        reviews_count?: number;
        pricing_model?: 'per_person' | 'per_session';
    };
    lang?: string;
    className?: string;
}
declare const GameCard: React__default.FC<GameProps>;

interface GameGridProps extends React.HTMLAttributes<HTMLDivElement> {
    columns?: 2 | 3 | 4;
    lang?: string;
    games?: GameProps['game'][];
}
declare const GameGrid: React.ForwardRefExoticComponent<GameGridProps & React.RefAttributes<HTMLDivElement>>;

interface HeroBannerProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string;
    subtitle?: string;
    imageUrl?: string;
    ctaText?: string;
    ctaLink?: string;
}
declare const HeroBanner: React.ForwardRefExoticComponent<HeroBannerProps & React.RefAttributes<HTMLDivElement>>;

interface HeroSearchBarProps extends React.HTMLAttributes<HTMLDivElement> {
    lang?: string;
    onSearch?: (query: string) => void;
    onLocationChange?: (location: string) => void;
}
declare const HeroSearchBar: React.ForwardRefExoticComponent<HeroSearchBarProps & React.RefAttributes<HTMLDivElement>>;

export { GameCard, type GameProps as GameCardProps, GameGrid, type GameGridProps, HeroBanner, type HeroBannerProps, HeroSearchBar, type HeroSearchBarProps };
