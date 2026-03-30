"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/components/content/index.ts
var content_exports = {};
__export(content_exports, {
  GameCard: () => GameCard,
  GameGrid: () => GameGrid,
  HeroBanner: () => HeroBanner,
  HeroSearchBar: () => HeroSearchBar
});
module.exports = __toCommonJS(content_exports);

// src/components/content/GameCard.tsx
var import_react = __toESM(require("react"));
var import_lucide_react = require("lucide-react");

// src/lib/cn.ts
var import_clsx = require("clsx");
var import_tailwind_merge = require("tailwind-merge");
function cn(...inputs) {
  return (0, import_tailwind_merge.twMerge)((0, import_clsx.clsx)(inputs));
}

// src/hooks/useCMSAware.ts
var React2 = __toESM(require("react"));

// src/context/CMSContext.tsx
var React = __toESM(require("react"));
var import_jsx_runtime = require("react/jsx-runtime");
var CMSContext = React.createContext(null);

// src/hooks/useCMSAware.ts
function useCMSAware(options) {
  const context = React2.useContext(CMSContext);
  const [isLoading, setIsLoading] = React2.useState(false);
  const [error, setError] = React2.useState(null);
  const [data, setData] = React2.useState(options?.defaultData || null);
  if (!context) {
    return {
      isCMSMode: false,
      lang: "es",
      fetchCMSData: async () => null,
      isLoading: false,
      error: "Not in CMS context",
      data: null,
      setData: () => {
      }
    };
  }
  const { isCMSMode, lang, fetchCMSData } = context;
  const autoFetch = React2.useCallback(
    async (slug, params) => {
      if (!isCMSMode) return null;
      setIsLoading(true);
      setError(null);
      try {
        const result = await fetchCMSData(slug, params);
        setData(result);
        return result;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Fetch failed";
        setError(errorMessage);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [isCMSMode, fetchCMSData]
  );
  return {
    isCMSMode,
    lang,
    fetchCMSData: autoFetch,
    isLoading,
    error,
    data,
    setData
  };
}

// src/components/content/GameCard.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var MOCK_GAMES = [
  {
    id: "cms-preview-1",
    name: "La Mansi\xF3n Encantada",
    city: "Madrid",
    players_min: 2,
    players_max: 6,
    duration: 60,
    difficulty: 4,
    price_min: 25,
    images: ["https://images.unsplash.com/photo-1566928532775-89a41e2c67da?w=600&h=400&fit=crop"],
    themes: [{ theme: { name: "Terror", slug: "terror" } }],
    rating: 4.8,
    reviews_count: 124,
    pricing_model: "per_person"
  },
  {
    id: "cms-preview-2",
    name: "El Secreto del Fara\xF3n",
    city: "Barcelona",
    players_min: 3,
    players_max: 8,
    duration: 75,
    difficulty: 3,
    price_min: 28,
    images: ["https://images.unsplash.com/photo-1576978085348-6d230e6c4a3a?w=600&h=400&fit=crop"],
    themes: [{ theme: { name: "Aventura", slug: "aventura" } }],
    rating: 4.6,
    reviews_count: 89,
    pricing_model: "per_person"
  },
  {
    id: "cms-preview-3",
    name: "Misi\xF3n Imposible",
    city: "Valencia",
    players_min: 4,
    players_max: 10,
    duration: 90,
    difficulty: 5,
    price_min: 22,
    images: ["https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=400&fit=crop"],
    themes: [{ theme: { name: "Sci-Fi", slug: "sci-fi" } }],
    rating: 4.9,
    reviews_count: 203,
    pricing_model: "per_person"
  }
];
function GameCardSkeleton() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "animate-pulse", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "aspect-[4/3] rounded-xl bg-gray-200 mb-3" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "h-4 bg-gray-200 rounded w-3/4" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "h-3 bg-gray-200 rounded w-1/2" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "h-3 bg-gray-200 rounded w-1/4" })
    ] })
  ] });
}
function GameCardContent({ game, lang, className }) {
  const [liked, setLiked] = import_react.default.useState(false);
  if (!game) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GameCardSkeleton, {});
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: `/${lang}/game/${game.id}`, className: cn("group block", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 mb-3", children: [
      game.images && game.images.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "img",
        {
          src: game.images[0],
          alt: game.name,
          className: "w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300",
          loading: "lazy"
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full h-full flex items-center justify-center bg-gray-100", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { className: "w-10 h-10 text-gray-300", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "8.5", cy: "8.5", r: "1.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m21 15-5-5L5 21" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          onClick: (e) => {
            e.preventDefault();
            e.stopPropagation();
            setLiked(!liked);
          },
          className: "absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white hover:scale-110 transition-all shadow-sm z-10",
          "aria-label": "Favorito",
          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.Heart, { className: `w-4 h-4 ${liked ? "fill-red-500 text-red-500" : "text-gray-600"}` })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/50 backdrop-blur-sm hidden sm:block", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-3 text-white text-xs font-medium", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.Timer, { className: "w-3.5 h-3.5" }),
          game.duration > 0 ? `${game.duration} min` : "\u2014"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.Users, { className: "w-3.5 h-3.5" }),
          game.players_min === 0 && game.players_max === 0 ? "?" : `${game.players_min}-${game.players_max}`
        ] }),
        game.themes?.slice(0, 2).map((t, i) => {
          const label = typeof t === "string" ? t : t?.theme?.name || t?.name || "";
          return label ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "bg-white/20 px-2 py-0.5 rounded-full capitalize", children: label }, i) : null;
        })
      ] }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-start justify-between gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "font-semibold text-[15px] text-tropical-text leading-snug line-clamp-1", children: game.name }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-1 shrink-0 mt-0.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.Star, { className: "w-3.5 h-3.5 fill-current text-tropical-primary" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-sm font-medium text-tropical-text", children: game.rating ? game.rating.toFixed(1) : "4.9" }),
          game.reviews_count ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-xs text-tropical-text/40", children: [
            "(",
            game.reviews_count,
            ")"
          ] }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "text-sm text-tropical-text/60 flex items-center gap-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.MapPin, { className: "w-3.5 h-3.5" }),
        game.city
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "text-sm text-tropical-text/60 sm:hidden", children: [
        game.duration > 0 ? `${game.duration} min` : "",
        " \xB7 ",
        game.players_min,
        "-",
        game.players_max,
        " jug."
      ] }),
      game.price_min > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "text-sm text-tropical-text pt-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "font-semibold", children: [
          game.price_min,
          "\u20AC"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-tropical-text/60 font-normal", children: game.pricing_model === "per_session" ? " / sesi\xF3n" : " / persona" })
      ] })
    ] })
  ] });
}
var GameCard = ({ game, lang = "es", className }) => {
  const { isCMSMode, data, isLoading } = useCMSAware();
  if (isCMSMode && !game) {
    const mockGame = MOCK_GAMES[Math.floor(Math.random() * MOCK_GAMES.length)];
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GameCardContent, { game: mockGame, lang, className });
  }
  if (!game) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GameCardSkeleton, {});
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GameCardContent, { game, lang, className });
};

// src/components/content/GameGrid.tsx
var React4 = __toESM(require("react"));
var import_jsx_runtime3 = require("react/jsx-runtime");
var gridClasses = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
};
var MOCK_GAMES_FOR_GRID = [
  {
    id: "cms-grid-1",
    name: "La Mansi\xF3n Encantada",
    city: "Madrid",
    players_min: 2,
    players_max: 6,
    duration: 60,
    difficulty: 4,
    price_min: 25,
    images: ["https://images.unsplash.com/photo-1566928532775-89a41e2c67da?w=600&h=400&fit=crop"],
    themes: [{ theme: { name: "Terror", slug: "terror" } }],
    rating: 4.8,
    reviews_count: 124,
    pricing_model: "per_person"
  },
  {
    id: "cms-grid-2",
    name: "El Secreto del Fara\xF3n",
    city: "Barcelona",
    players_min: 3,
    players_max: 8,
    duration: 75,
    difficulty: 3,
    price_min: 28,
    images: ["https://images.unsplash.com/photo-1576978085348-6d230e6c4a3a?w=600&h=400&fit=crop"],
    themes: [{ theme: { name: "Aventura", slug: "aventura" } }],
    rating: 4.6,
    reviews_count: 89,
    pricing_model: "per_person"
  },
  {
    id: "cms-grid-3",
    name: "Misi\xF3n Imposible",
    city: "Valencia",
    players_min: 4,
    players_max: 10,
    duration: 90,
    difficulty: 5,
    price_min: 22,
    images: ["https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=400&fit=crop"],
    themes: [{ theme: { name: "Sci-Fi", slug: "sci-fi" } }],
    rating: 4.9,
    reviews_count: 203,
    pricing_model: "per_person"
  },
  {
    id: "cms-grid-4",
    name: "El Misterio del Biblioteca",
    city: "Sevilla",
    players_min: 2,
    players_max: 4,
    duration: 60,
    difficulty: 2,
    price_min: 20,
    images: ["https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop"],
    themes: [{ theme: { name: "Misterio", slug: "misterio" } }],
    rating: 4.7,
    reviews_count: 156,
    pricing_model: "per_person"
  },
  {
    id: "cms-grid-5",
    name: "Aventuras en el Espacio",
    city: "Bilbao",
    players_min: 3,
    players_max: 6,
    duration: 75,
    difficulty: 4,
    price_min: 30,
    images: ["https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&h=400&fit=crop"],
    themes: [{ theme: { name: "Sci-Fi", slug: "sci-fi" } }],
    rating: 4.5,
    reviews_count: 78,
    pricing_model: "per_person"
  },
  {
    id: "cms-grid-6",
    name: "La Isla del Tesoro",
    city: "M\xE1laga",
    players_min: 4,
    players_max: 8,
    duration: 90,
    difficulty: 3,
    price_min: 24,
    images: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop"],
    themes: [{ theme: { name: "Aventura", slug: "aventura" } }],
    rating: 4.4,
    reviews_count: 92,
    pricing_model: "per_person"
  }
];
var GameGrid = React4.forwardRef(
  ({ className, columns = 3, lang = "es", games, children, ...props }, ref) => {
    const { isCMSMode } = useCMSAware();
    const displayGames = games || (isCMSMode && !children ? MOCK_GAMES_FOR_GRID : []);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "div",
      {
        ref,
        className: cn(
          "grid gap-4 sm:gap-6",
          gridClasses[columns],
          className
        ),
        ...props,
        children: displayGames.length > 0 ? displayGames.map((game, index) => game ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(GameCard, { game, lang }, game.id || index) : null) : children
      }
    );
  }
);
GameGrid.displayName = "GameGrid";

// src/components/content/HeroBanner.tsx
var React6 = __toESM(require("react"));

// src/components/ui/Button.tsx
var React5 = __toESM(require("react"));
var import_class_variance_authority = require("class-variance-authority");
var import_jsx_runtime4 = require("react/jsx-runtime");
var buttonVariants = (0, import_class_variance_authority.cva)(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-bold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97] touch-manipulation select-none",
  {
    variants: {
      variant: {
        default: "bg-tropical-primary text-white hover:bg-tropical-primary/90 shadow-lg hover:shadow-xl",
        secondary: "bg-tropical-secondary text-white hover:bg-tropical-secondary/90 shadow-md",
        outline: "border-2 border-tropical-primary text-tropical-primary bg-transparent hover:bg-tropical-primary/10",
        ghost: "hover:bg-tropical-primary/10 text-tropical-text",
        cta: "bg-tropical-accent text-white hover:bg-tropical-accent/90 shadow-lg hover:shadow-orange-500/20",
        link: "text-tropical-primary underline-offset-4 hover:underline",
        tropical: "bg-tropical-primary text-white hover:bg-tropical-primary/90 shadow-lg",
        destructive: "bg-red-500 text-white hover:bg-red-600",
        success: "bg-green-500 text-white hover:bg-green-600",
        warning: "bg-amber-500 text-white hover:bg-amber-600"
      },
      size: {
        default: "h-11 sm:h-10 px-5 py-2 min-w-[44px]",
        sm: "h-9 rounded-lg px-3",
        lg: "h-12 sm:h-12 rounded-xl px-8 text-base min-w-[48px]",
        icon: "h-11 w-11 sm:h-10 sm:w-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Button = React5.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "button",
      {
        className: cn(buttonVariants({ variant, size, className })),
        ref,
        ...props
      }
    );
  }
);
Button.displayName = "Button";

// src/components/content/HeroBanner.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var HeroBanner = React6.forwardRef(
  ({ className, title, subtitle, imageUrl, ctaText, ctaLink, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "div",
      {
        ref,
        className: cn(
          "relative overflow-hidden rounded-2xl bg-gradient-to-br from-tropical-primary to-tropical-secondary",
          className
        ),
        style: imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: "cover", backgroundPosition: "center" } : {},
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "relative z-10 p-8 sm:p-12 lg:p-16 flex flex-col items-center justify-center text-center min-h-[400px]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { className: "text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 max-w-4xl", children: title }),
            subtitle && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-xl text-white/80 mb-8 max-w-2xl", children: subtitle }),
            ctaText && ctaLink && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Button, { size: "lg", variant: "tropical", asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { href: ctaLink, children: ctaText }) })
          ] })
        ]
      }
    );
  }
);
HeroBanner.displayName = "HeroBanner";

// src/components/content/HeroSearchBar.tsx
var React7 = __toESM(require("react"));
var import_lucide_react2 = require("lucide-react");
var import_jsx_runtime6 = require("react/jsx-runtime");
var HeroSearchBar = React7.forwardRef(
  ({ className, lang = "es", onSearch, onLocationChange, ...props }, ref) => {
    const [query, setQuery] = React7.useState("");
    const [location, setLocation] = React7.useState("");
    const handleSearch = (e) => {
      e.preventDefault();
      onSearch?.(query);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "div",
      {
        ref,
        className: cn(
          "bg-white rounded-2xl shadow-xl p-3 sm:p-4",
          className
        ),
        ...props,
        children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("form", { onSubmit: handleSearch, className: "flex flex-col sm:flex-row gap-2 sm:gap-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex-1 flex items-center gap-2 px-3 py-2 sm:border-r border-tropical-primary/10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react2.Search, { className: "w-5 h-5 text-tropical-primary shrink-0" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "input",
              {
                type: "text",
                value: query,
                onChange: (e) => setQuery(e.target.value),
                placeholder: lang === "es" ? "Escape room, tema..." : "Escape room, theme...",
                className: "flex-1 outline-none text-tropical-text placeholder:text-tropical-text/40 text-sm"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex-1 flex items-center gap-2 px-3 py-2 sm:border-r border-tropical-primary/10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react2.MapPin, { className: "w-5 h-5 text-tropical-primary shrink-0" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "input",
              {
                type: "text",
                value: location,
                onChange: (e) => setLocation(e.target.value),
                placeholder: lang === "es" ? "Ciudad o provincia..." : "City or province...",
                className: "flex-1 outline-none text-tropical-text placeholder:text-tropical-text/40 text-sm",
                onChangeCapture: (e) => onLocationChange?.(e.currentTarget.value)
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { type: "submit", variant: "cta", className: "h-11 px-6", children: lang === "es" ? "Buscar" : "Search" })
        ] })
      }
    );
  }
);
HeroSearchBar.displayName = "HeroSearchBar";
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  GameCard,
  GameGrid,
  HeroBanner,
  HeroSearchBar
});
//# sourceMappingURL=content.js.map