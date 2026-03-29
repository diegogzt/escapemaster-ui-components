# @escapemaster/ui-components

Shared UI component library for EscapeMaster marketplace and admin panel.

## Installation

```bash
npm install @escapemaster/ui-components@0.1.0-beta.1
```

## Components

### UI Primitives
- `Button` - Button with CVA variants (default, secondary, outline, ghost, cta, tropical, destructive, success, warning)
- `Badge` - Badge with variants (default, secondary, destructive, outline, tropical, success, warning)
- `Card` - Card with header, title, description, content, footer
- `Input` - Form input with variants
- `Table` - Table components (Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption)

### Layout
- `Container` - Max-width content container
- `SectionContainer` - Wrapper section with background options
- `SectionTitle` - Section header with title and optional subtitle

### Content
- `GameCard` - Individual game/room card with image, rating, price
- `GameGrid` - Grid layout for game cards
- `HeroBanner` - Full-width banner with title, subtitle and CTA
- `HeroSearchBar` - Search form with location and query inputs

### Interactive
- `AdvancedFilters` - Expandable filters for search
- `AuthStatus` - Login/logout status display
- `BookingWidget` - Date/time/players selection for booking
- `ChatWidget` - Floating chat support widget
- `MapSearch` - Interactive map with room markers
- `UserDashboard` - User profile and bookings overview

## Component Registry

The package includes a component registry for CMS integration:

```tsx
import { getComponentBySlug, registry, getComponentSlugs } from '@escapemaster/ui-components';

// Get component by slug
const component = getComponentBySlug('hero-banner');
if (component) {
  const { component: Component, defaultProps } = component;
}

// Get all available slugs
const slugs = getComponentSlugs();
// ['hero-banner', 'hero-search-bar', 'game-grid', 'game-card', ...]
```

### Registry Slugs

| Slug | Component | Category |
|------|-----------|----------|
| `button` | Button | Primitives |
| `badge` | Badge | Primitives |
| `card` | Card | Primitives |
| `input` | Input | Primitives |
| `container` | Container | Layout |
| `section-container` | SectionContainer | Layout |
| `section-title` | SectionTitle | Layout |
| `hero-banner` | HeroBanner | Content |
| `hero-search-bar` | HeroSearchBar | Content |
| `game-card` | GameCard | Content |
| `game-grid` | GameGrid | Content |
| `advanced-filters` | AdvancedFilters | Interactive |
| `auth-status` | AuthStatus | Interactive |
| `booking-widget` | BookingWidget | Interactive |
| `chat-widget` | ChatWidget | Interactive |
| `map-search` | MapSearch | Interactive |
| `user-dashboard` | UserDashboard | Interactive |

## Usage

### Basic Import

```tsx
import { Button, Badge, Card } from '@escapemaster/ui-components';

function MyComponent() {
  return (
    <Card>
      <Badge variant="tropical">New</Badge>
      <h2>Title</h2>
      <Button variant="cta">Click me</Button>
    </Card>
  );
}
```

### Using cn Utility

```tsx
import { cn } from '@escapemaster/ui-components';

function MyComponent({ className }) {
  return <div className={cn("base-class", className)}>Content</div>;
}
```

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Watch mode
npm run dev
```

## Workspace Structure

This package is part of a monorepo workspace:

```
escapemaster-workspace/
├── packages/
│   └── escapemaster-ui-components/  # Shared components
├── web/
│   └── frontend/                     # Marketplace B2C
└── master/                          # Admin Panel B2B
```

## License

MIT