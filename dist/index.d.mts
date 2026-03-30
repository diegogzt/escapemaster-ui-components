export { Badge, BadgeProps, Button, ButtonProps, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Input, InputProps, Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow, badgeVariants, buttonVariants } from './components/ui.mjs';
export { Container, ContainerProps, SectionContainer, SectionContainerProps, SectionTitle, SectionTitleProps } from './components/layout.mjs';
export { GameCard, GameCardProps, GameGrid, GameGridProps, HeroBanner, HeroBannerProps, HeroSearchBar, HeroSearchBarProps } from './components/content.mjs';
export { AdvancedFilters, AdvancedFiltersProps, AuthStatus, AuthStatusProps, BookingWidget, BookingWidgetProps, ChatWidget, ChatWidgetProps, FilterState, MapMarker, MapSearch, MapSearchProps, UserDashboard, UserDashboardProps } from './components/interactive.mjs';
export { RegistryComponent, getAllComponents, getComponentBySlug, getComponentSlugs, registry } from './registry.mjs';
import { ClassValue } from 'clsx';
import * as react_jsx_runtime from 'react/jsx-runtime';
import * as React from 'react';
import 'class-variance-authority/types';
import 'class-variance-authority';

declare function cn(...inputs: ClassValue[]): string;

interface CMSContextValue {
    isCMSMode: boolean;
    lang: string;
    apiBaseUrl: string;
    fetchCMSData: (componentSlug: string, params?: Record<string, any>) => Promise<any>;
}
interface CMSProviderProps {
    children: React.ReactNode;
    isCMSMode?: boolean;
    lang?: string;
    apiBaseUrl?: string;
}
declare function CMSProvider({ children, isCMSMode, lang, apiBaseUrl, fetchCMSData }: CMSProviderProps & {
    fetchCMSData?: CMSContextValue["fetchCMSData"];
}): react_jsx_runtime.JSX.Element;
declare function useCMSContext(): CMSContextValue;

interface UseCMSAwareOptions {
    componentSlug?: string;
    defaultData?: any;
}
interface UseCMSAwareReturn {
    isCMSMode: boolean;
    lang: string;
    fetchCMSData: CMSContextValue["fetchCMSData"];
    isLoading: boolean;
    error: string | null;
    data: any;
    setData: React.Dispatch<React.SetStateAction<any>>;
}
declare function useCMSAware(options?: UseCMSAwareOptions): UseCMSAwareReturn;

interface CMSSearchParams {
    limit?: number;
    offset?: number;
    city?: string;
    theme?: string;
    sortBy?: 'rating' | 'price' | 'newest';
}
interface CMSRoom {
    id: string;
    name: string;
    city: string;
    players_min: number;
    players_max: number;
    duration: number;
    difficulty: number;
    price_min: number;
    images: string[];
    rating: number;
    reviews_count: number;
    themes: {
        theme: {
            name: string;
            slug: string;
        };
    }[];
    pricing_model: 'per_person' | 'per_booking';
    description?: string;
    lat?: number;
    lng?: number;
}
interface CMSRoomsResponse {
    rooms: CMSRoom[];
    total: number;
}
declare function fetchCMSRooms(apiBaseUrl: string, params?: CMSSearchParams): Promise<CMSRoomsResponse>;
declare function fetchCMSNearbyRooms(apiBaseUrl: string, city: string, limit?: number): Promise<CMSRoom[]>;
declare function fetchCMSSearchRooms(apiBaseUrl: string, params?: {
    city?: string;
    theme?: string;
    limit?: number;
    offset?: number;
}): Promise<CMSRoom[]>;
declare function getDefaultRoomImage(roomId: string): string;

export { type CMSContextValue, CMSProvider, type CMSProviderProps, type CMSRoom, type CMSRoomsResponse, type CMSSearchParams, type UseCMSAwareOptions, type UseCMSAwareReturn, cn, fetchCMSNearbyRooms, fetchCMSRooms, fetchCMSSearchRooms, getDefaultRoomImage, useCMSAware, useCMSContext };
