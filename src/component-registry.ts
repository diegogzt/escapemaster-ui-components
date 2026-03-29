import * as React from "react"

export interface RegistryComponent {
  name: string
  slug: string
  component: React.ComponentType<any>
  defaultProps?: Record<string, any>
  description?: string
}

const registry: RegistryComponent[] = [
  {
    name: "Hero Banner",
    slug: "hero-banner",
    component: React.lazy(() => import("./components/content/HeroBanner").then(m => ({ default: m.HeroBanner }))),
    defaultProps: {
      title: "Escape Rooms en España",
      subtitle: "Reserva las mejores experiencias de escape",
      ctaText: "Ver Salas",
      ctaLink: "/es/search"
    },
    description: "Full-width banner with title, subtitle and CTA"
  },
  {
    name: "Hero Search Bar",
    slug: "hero-search-bar",
    component: React.lazy(() => import("./components/content/HeroSearchBar").then(m => ({ default: m.HeroSearchBar }))),
    defaultProps: {},
    description: "Search form with location and query inputs"
  },
  {
    name: "Game Grid",
    slug: "game-grid",
    component: React.lazy(() => import("./components/content/GameGrid").then(m => ({ default: m.GameGrid }))),
    defaultProps: {
      columns: 3
    },
    description: "Grid layout for game cards"
  },
  {
    name: "Game Card",
    slug: "game-card",
    component: React.lazy(() => import("./components/content/GameCard").then(m => ({ default: m.GameCard }))),
    defaultProps: {},
    description: "Individual game/room card"
  },
  {
    name: "Section Container",
    slug: "section-container",
    component: React.lazy(() => import("./components/layout/SectionContainer").then(m => ({ default: m.SectionContainer }))),
    defaultProps: {
      background: "white"
    },
    description: "Wrapper section with background options"
  },
  {
    name: "Container",
    slug: "container",
    component: React.lazy(() => import("./components/layout/Container").then(m => ({ default: m.Container }))),
    defaultProps: {},
    description: "Max-width content container"
  },
  {
    name: "Section Title",
    slug: "section-title",
    component: React.lazy(() => import("./components/layout/SectionTitle").then(m => ({ default: m.SectionTitle }))),
    defaultProps: {
      title: "Título de sección",
      subtitle: ""
    },
    description: "Section header with title and optional subtitle"
  },
  {
    name: "Advanced Filters",
    slug: "advanced-filters",
    component: React.lazy(() => import("./components/interactive/AdvancedFilters").then(m => ({ default: m.AdvancedFilters }))),
    defaultProps: {},
    description: "Expandable filters for search"
  },
  {
    name: "Auth Status",
    slug: "auth-status",
    component: React.lazy(() => import("./components/interactive/AuthStatus").then(m => ({ default: m.AuthStatus }))),
    defaultProps: {},
    description: "Login/logout status display"
  },
  {
    name: "Booking Widget",
    slug: "booking-widget",
    component: React.lazy(() => import("./components/interactive/BookingWidget").then(m => ({ default: m.BookingWidget }))),
    defaultProps: {},
    description: "Date/time/players selection for booking"
  },
  {
    name: "Chat Widget",
    slug: "chat-widget",
    component: React.lazy(() => import("./components/interactive/ChatWidget").then(m => ({ default: m.ChatWidget }))),
    defaultProps: {},
    description: "Floating chat support widget"
  },
  {
    name: "Map Search",
    slug: "map-search",
    component: React.lazy(() => import("./components/interactive/MapSearch").then(m => ({ default: m.MapSearch }))),
    defaultProps: {},
    description: "Interactive map with room markers"
  },
  {
    name: "User Dashboard",
    slug: "user-dashboard",
    component: React.lazy(() => import("./components/interactive/UserDashboard").then(m => ({ default: m.UserDashboard }))),
    defaultProps: {},
    description: "User profile and bookings overview"
  }
]

export function getComponentBySlug(slug: string): RegistryComponent | undefined {
  return registry.find(c => c.slug === slug)
}

export function getAllComponents(): RegistryComponent[] {
  return registry
}

export function getComponentSlugs(): string[] {
  return registry.map(c => c.slug)
}

export { registry }