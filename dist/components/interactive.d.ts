import * as React from 'react';

interface AdvancedFiltersProps extends React.HTMLAttributes<HTMLDivElement> {
    lang?: string;
    onApply?: (filters: FilterState) => void;
}
interface FilterState {
    city: string;
    theme: string[];
    difficulty: string[];
    priceRange: [number, number];
    duration: number | null;
}
declare const AdvancedFilters: React.ForwardRefExoticComponent<AdvancedFiltersProps & React.RefAttributes<HTMLDivElement>>;

interface AuthStatusProps extends React.HTMLAttributes<HTMLDivElement> {
    lang?: string;
    user?: {
        name?: string;
        email?: string;
        avatar?: string;
    } | null;
    onLogin?: () => void;
    onLogout?: () => void;
}
declare const AuthStatus: React.ForwardRefExoticComponent<AuthStatusProps & React.RefAttributes<HTMLDivElement>>;

interface BookingWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    lang?: string;
    room?: {
        id: string;
        name: string;
        price: number;
        duration: number;
        maxPlayers: number;
        minPlayers: number;
    };
    onBook?: (data: {
        date: string;
        time: string;
        players: number;
    }) => void;
}
declare const BookingWidget: React.ForwardRefExoticComponent<BookingWidgetProps & React.RefAttributes<HTMLDivElement>>;

interface ChatWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    lang?: string;
    roomName?: string;
    roomId?: string;
}
declare const ChatWidget: React.ForwardRefExoticComponent<ChatWidgetProps & React.RefAttributes<HTMLDivElement>>;

interface MapMarker {
    id: string;
    name: string;
    lat: number;
    lng: number;
    city: string;
    price?: number;
    rating?: number;
}
interface MapSearchProps extends React.HTMLAttributes<HTMLDivElement> {
    lang?: string;
    markers?: MapMarker[];
    center?: [number, number];
    zoom?: number;
    onMarkerClick?: (marker: MapMarker) => void;
}
declare const MapSearch: React.ForwardRefExoticComponent<MapSearchProps & React.RefAttributes<HTMLDivElement>>;

interface Booking {
    id: string;
    roomName: string;
    date: string;
    time: string;
    status: "upcoming" | "completed" | "cancelled";
}
interface UserDashboardProps extends React.HTMLAttributes<HTMLDivElement> {
    lang?: string;
    user?: {
        name?: string;
        email?: string;
        avatar?: string;
    };
    bookings?: Booking[];
    favoritesCount?: number;
    onLogout?: () => void;
}
declare const UserDashboard: React.ForwardRefExoticComponent<UserDashboardProps & React.RefAttributes<HTMLDivElement>>;

export { AdvancedFilters, type AdvancedFiltersProps, AuthStatus, type AuthStatusProps, BookingWidget, type BookingWidgetProps, ChatWidget, type ChatWidgetProps, type FilterState, type MapMarker, MapSearch, type MapSearchProps, UserDashboard, type UserDashboardProps };
