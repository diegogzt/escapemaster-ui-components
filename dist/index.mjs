var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/lib/cn.ts
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
var init_cn = __esm({
  "src/lib/cn.ts"() {
    "use strict";
  }
});

// src/components/ui/Button.tsx
import * as React from "react";
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
var buttonVariants, Button;
var init_Button = __esm({
  "src/components/ui/Button.tsx"() {
    "use strict";
    init_cn();
    buttonVariants = cva(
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
    Button = React.forwardRef(
      ({ className, variant, size, asChild = false, ...props }, ref) => {
        return /* @__PURE__ */ jsx(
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
  }
});

// src/components/ui/Badge.tsx
import { cva as cva2 } from "class-variance-authority";
import { jsx as jsx2 } from "react/jsx-runtime";
function Badge({ className, variant, ...props }) {
  return /* @__PURE__ */ jsx2("div", { className: cn(badgeVariants({ variant }), className), ...props });
}
var badgeVariants;
var init_Badge = __esm({
  "src/components/ui/Badge.tsx"() {
    "use strict";
    init_cn();
    badgeVariants = cva2(
      "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      {
        variants: {
          variant: {
            default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
            secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
            destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
            outline: "text-foreground",
            tropical: "border-transparent bg-tropical-secondary text-white shadow hover:opacity-90",
            success: "border-transparent bg-green-500 text-white shadow hover:bg-green-600",
            warning: "border-transparent bg-amber-500 text-white shadow hover:bg-amber-600"
          }
        },
        defaultVariants: {
          variant: "default"
        }
      }
    );
  }
});

// src/components/layout/SectionTitle.tsx
var SectionTitle_exports = {};
__export(SectionTitle_exports, {
  SectionTitle: () => SectionTitle
});
import * as React5 from "react";
import { jsx as jsx6, jsxs as jsxs2 } from "react/jsx-runtime";
var SectionTitle;
var init_SectionTitle = __esm({
  "src/components/layout/SectionTitle.tsx"() {
    "use strict";
    init_cn();
    SectionTitle = React5.forwardRef(
      ({ className, title, subtitle, align = "center", ...props }, ref) => {
        return /* @__PURE__ */ jsxs2(
          "div",
          {
            ref,
            className: cn(
              "mb-8 sm:mb-12",
              align === "left" && "text-left",
              align === "center" && "text-center",
              align === "right" && "text-right",
              className
            ),
            ...props,
            children: [
              /* @__PURE__ */ jsx6("h2", { className: "text-3xl sm:text-4xl lg:text-5xl font-black text-tropical-primary tracking-tight", children: title }),
              subtitle && /* @__PURE__ */ jsx6("p", { className: "mt-3 text-lg sm:text-xl text-tropical-text/70 max-w-2xl mx-auto", children: subtitle })
            ]
          }
        );
      }
    );
    SectionTitle.displayName = "SectionTitle";
  }
});

// src/components/layout/SectionContainer.tsx
var SectionContainer_exports = {};
__export(SectionContainer_exports, {
  SectionContainer: () => SectionContainer
});
import * as React6 from "react";
import { jsx as jsx7 } from "react/jsx-runtime";
var bgClasses, paddingClasses, SectionContainer;
var init_SectionContainer = __esm({
  "src/components/layout/SectionContainer.tsx"() {
    "use strict";
    init_cn();
    bgClasses = {
      "white": "bg-white",
      "tropical-bg": "bg-tropical-bg",
      "tropical-card": "bg-tropical-card",
      "tropical-primary": "bg-tropical-primary",
      "tropical-secondary": "bg-tropical-secondary"
    };
    paddingClasses = {
      "none": "",
      "sm": "py-6 sm:py-8",
      "default": "py-10 sm:py-12 lg:py-16",
      "lg": "py-12 sm:py-16 lg:py-20",
      "xl": "py-16 sm:py-20 lg:py-24"
    };
    SectionContainer = React6.forwardRef(
      ({ className, background = "white", padding = "default", ...props }, ref) => {
        return /* @__PURE__ */ jsx7(
          "div",
          {
            ref,
            className: cn(
              bgClasses[background],
              paddingClasses[padding],
              className
            ),
            ...props
          }
        );
      }
    );
    SectionContainer.displayName = "SectionContainer";
  }
});

// src/components/layout/Container.tsx
var Container_exports = {};
__export(Container_exports, {
  Container: () => Container
});
import * as React7 from "react";
import { jsx as jsx8 } from "react/jsx-runtime";
var sizeClasses, Container;
var init_Container = __esm({
  "src/components/layout/Container.tsx"() {
    "use strict";
    init_cn();
    sizeClasses = {
      sm: "max-w-3xl",
      default: "max-w-5xl",
      lg: "max-w-6xl",
      xl: "max-w-7xl",
      full: "max-w-full"
    };
    Container = React7.forwardRef(
      ({ className, size = "default", ...props }, ref) => {
        return /* @__PURE__ */ jsx8(
          "div",
          {
            ref,
            className: cn(
              "mx-auto px-4 sm:px-6 lg:px-8",
              sizeClasses[size],
              className
            ),
            ...props
          }
        );
      }
    );
    Container.displayName = "Container";
  }
});

// src/components/content/GameCard.tsx
var GameCard_exports = {};
__export(GameCard_exports, {
  GameCard: () => GameCard
});
import React8 from "react";
import { MapPin, Users, Timer, Star, Heart } from "lucide-react";
import { jsx as jsx9, jsxs as jsxs3 } from "react/jsx-runtime";
var GameCard;
var init_GameCard = __esm({
  "src/components/content/GameCard.tsx"() {
    "use strict";
    init_cn();
    GameCard = ({ game, lang = "es", className }) => {
      const [liked, setLiked] = React8.useState(false);
      return /* @__PURE__ */ jsxs3("a", { href: `/${lang}/game/${game.id}`, className: cn("group block", className), children: [
        /* @__PURE__ */ jsxs3("div", { className: "relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 mb-3", children: [
          game.images && game.images.length > 0 ? /* @__PURE__ */ jsx9(
            "img",
            {
              src: game.images[0],
              alt: game.name,
              className: "w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300",
              loading: "lazy"
            }
          ) : /* @__PURE__ */ jsx9("div", { className: "w-full h-full flex items-center justify-center bg-gray-100", children: /* @__PURE__ */ jsxs3("svg", { className: "w-10 h-10 text-gray-300", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [
            /* @__PURE__ */ jsx9("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
            /* @__PURE__ */ jsx9("circle", { cx: "8.5", cy: "8.5", r: "1.5" }),
            /* @__PURE__ */ jsx9("path", { d: "m21 15-5-5L5 21" })
          ] }) }),
          /* @__PURE__ */ jsx9(
            "button",
            {
              onClick: (e) => {
                e.preventDefault();
                e.stopPropagation();
                setLiked(!liked);
              },
              className: "absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white hover:scale-110 transition-all shadow-sm z-10",
              "aria-label": "Favorito",
              children: /* @__PURE__ */ jsx9(Heart, { className: `w-4 h-4 ${liked ? "fill-red-500 text-red-500" : "text-gray-600"}` })
            }
          ),
          /* @__PURE__ */ jsx9("div", { className: "absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/50 backdrop-blur-sm hidden sm:block", children: /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-3 text-white text-xs font-medium", children: [
            /* @__PURE__ */ jsxs3("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsx9(Timer, { className: "w-3.5 h-3.5" }),
              game.duration > 0 ? `${game.duration} min` : "\u2014"
            ] }),
            /* @__PURE__ */ jsxs3("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsx9(Users, { className: "w-3.5 h-3.5" }),
              game.players_min === 0 && game.players_max === 0 ? "?" : `${game.players_min}-${game.players_max}`
            ] }),
            game.themes?.slice(0, 2).map((t, i) => {
              const label = typeof t === "string" ? t : t?.theme?.name || t?.name || "";
              return label ? /* @__PURE__ */ jsx9("span", { className: "bg-white/20 px-2 py-0.5 rounded-full capitalize", children: label }, i) : null;
            })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs3("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxs3("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsx9("h3", { className: "font-semibold text-[15px] text-tropical-text leading-snug line-clamp-1", children: game.name }),
            /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-1 shrink-0 mt-0.5", children: [
              /* @__PURE__ */ jsx9(Star, { className: "w-3.5 h-3.5 fill-current text-tropical-primary" }),
              /* @__PURE__ */ jsx9("span", { className: "text-sm font-medium text-tropical-text", children: game.rating ? game.rating.toFixed(1) : "4.9" }),
              game.reviews_count ? /* @__PURE__ */ jsxs3("span", { className: "text-xs text-tropical-text/40", children: [
                "(",
                game.reviews_count,
                ")"
              ] }) : null
            ] })
          ] }),
          /* @__PURE__ */ jsxs3("p", { className: "text-sm text-tropical-text/60 flex items-center gap-1", children: [
            /* @__PURE__ */ jsx9(MapPin, { className: "w-3.5 h-3.5" }),
            game.city
          ] }),
          /* @__PURE__ */ jsxs3("p", { className: "text-sm text-tropical-text/60 sm:hidden", children: [
            game.duration > 0 ? `${game.duration} min` : "",
            " \xB7 ",
            game.players_min,
            "-",
            game.players_max,
            " jug."
          ] }),
          game.price_min > 0 && /* @__PURE__ */ jsxs3("p", { className: "text-sm text-tropical-text pt-1", children: [
            /* @__PURE__ */ jsxs3("span", { className: "font-semibold", children: [
              game.price_min,
              "\u20AC"
            ] }),
            /* @__PURE__ */ jsx9("span", { className: "text-tropical-text/60 font-normal", children: game.pricing_model === "per_session" ? " / sesi\xF3n" : " / persona" })
          ] })
        ] })
      ] });
    };
  }
});

// src/components/content/GameGrid.tsx
var GameGrid_exports = {};
__export(GameGrid_exports, {
  GameGrid: () => GameGrid
});
import * as React9 from "react";
import { jsx as jsx10 } from "react/jsx-runtime";
var gridClasses, GameGrid;
var init_GameGrid = __esm({
  "src/components/content/GameGrid.tsx"() {
    "use strict";
    init_cn();
    gridClasses = {
      2: "grid-cols-1 sm:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    };
    GameGrid = React9.forwardRef(
      ({ className, columns = 3, ...props }, ref) => {
        return /* @__PURE__ */ jsx10(
          "div",
          {
            ref,
            className: cn(
              "grid gap-4 sm:gap-6",
              gridClasses[columns],
              className
            ),
            ...props
          }
        );
      }
    );
    GameGrid.displayName = "GameGrid";
  }
});

// src/components/content/HeroBanner.tsx
var HeroBanner_exports = {};
__export(HeroBanner_exports, {
  HeroBanner: () => HeroBanner
});
import * as React10 from "react";
import { jsx as jsx11, jsxs as jsxs4 } from "react/jsx-runtime";
var HeroBanner;
var init_HeroBanner = __esm({
  "src/components/content/HeroBanner.tsx"() {
    "use strict";
    init_cn();
    init_Button();
    HeroBanner = React10.forwardRef(
      ({ className, title, subtitle, imageUrl, ctaText, ctaLink, ...props }, ref) => {
        return /* @__PURE__ */ jsxs4(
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
              /* @__PURE__ */ jsx11("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" }),
              /* @__PURE__ */ jsxs4("div", { className: "relative z-10 p-8 sm:p-12 lg:p-16 flex flex-col items-center justify-center text-center min-h-[400px]", children: [
                /* @__PURE__ */ jsx11("h1", { className: "text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 max-w-4xl", children: title }),
                subtitle && /* @__PURE__ */ jsx11("p", { className: "text-xl text-white/80 mb-8 max-w-2xl", children: subtitle }),
                ctaText && ctaLink && /* @__PURE__ */ jsx11(Button, { size: "lg", variant: "tropical", asChild: true, children: /* @__PURE__ */ jsx11("a", { href: ctaLink, children: ctaText }) })
              ] })
            ]
          }
        );
      }
    );
    HeroBanner.displayName = "HeroBanner";
  }
});

// src/components/content/HeroSearchBar.tsx
var HeroSearchBar_exports = {};
__export(HeroSearchBar_exports, {
  HeroSearchBar: () => HeroSearchBar
});
import * as React11 from "react";
import { Search, MapPin as MapPin2 } from "lucide-react";
import { jsx as jsx12, jsxs as jsxs5 } from "react/jsx-runtime";
var HeroSearchBar;
var init_HeroSearchBar = __esm({
  "src/components/content/HeroSearchBar.tsx"() {
    "use strict";
    init_cn();
    init_Button();
    HeroSearchBar = React11.forwardRef(
      ({ className, lang = "es", onSearch, onLocationChange, ...props }, ref) => {
        const [query, setQuery] = React11.useState("");
        const [location, setLocation] = React11.useState("");
        const handleSearch = (e) => {
          e.preventDefault();
          onSearch?.(query);
        };
        return /* @__PURE__ */ jsx12(
          "div",
          {
            ref,
            className: cn(
              "bg-white rounded-2xl shadow-xl p-3 sm:p-4",
              className
            ),
            ...props,
            children: /* @__PURE__ */ jsxs5("form", { onSubmit: handleSearch, className: "flex flex-col sm:flex-row gap-2 sm:gap-0", children: [
              /* @__PURE__ */ jsxs5("div", { className: "flex-1 flex items-center gap-2 px-3 py-2 sm:border-r border-tropical-primary/10", children: [
                /* @__PURE__ */ jsx12(Search, { className: "w-5 h-5 text-tropical-primary shrink-0" }),
                /* @__PURE__ */ jsx12(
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
              /* @__PURE__ */ jsxs5("div", { className: "flex-1 flex items-center gap-2 px-3 py-2 sm:border-r border-tropical-primary/10", children: [
                /* @__PURE__ */ jsx12(MapPin2, { className: "w-5 h-5 text-tropical-primary shrink-0" }),
                /* @__PURE__ */ jsx12(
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
              /* @__PURE__ */ jsx12(Button, { type: "submit", variant: "cta", className: "h-11 px-6", children: lang === "es" ? "Buscar" : "Search" })
            ] })
          }
        );
      }
    );
    HeroSearchBar.displayName = "HeroSearchBar";
  }
});

// src/components/interactive/AdvancedFilters.tsx
var AdvancedFilters_exports = {};
__export(AdvancedFilters_exports, {
  AdvancedFilters: () => AdvancedFilters
});
import * as React12 from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { jsx as jsx13, jsxs as jsxs6 } from "react/jsx-runtime";
var AdvancedFilters;
var init_AdvancedFilters = __esm({
  "src/components/interactive/AdvancedFilters.tsx"() {
    "use strict";
    init_cn();
    init_Button();
    init_Badge();
    AdvancedFilters = React12.forwardRef(
      ({ className, lang = "es", onApply, ...props }, ref) => {
        const [isOpen, setIsOpen] = React12.useState(false);
        const [filters, setFilters] = React12.useState({
          city: "",
          theme: [],
          difficulty: [],
          priceRange: [0, 200],
          duration: null
        });
        const themes = [
          { label: lang === "es" ? "Terror" : "Horror", value: "terror" },
          { label: lang === "es" ? "Aventura" : "Adventure", value: "aventura" },
          { label: lang === "es" ? "Misterio" : "Mystery", value: "misterio" },
          { label: lang === "es" ? "Sci-Fi" : "Sci-Fi", value: "sci-fi" },
          { label: lang === "es" ? "Comedia" : "Comedy", value: "comedia" }
        ];
        const difficulties = [
          { label: "1-2", value: "easy" },
          { label: "3-4", value: "medium" },
          { label: "5-6", value: "hard" },
          { label: "7+", value: "extreme" }
        ];
        const handleApply = () => {
          onApply?.(filters);
          setIsOpen(false);
        };
        const handleReset = () => {
          setFilters({
            city: "",
            theme: [],
            difficulty: [],
            priceRange: [0, 200],
            duration: null
          });
        };
        const toggleArrayFilter = (key, value) => {
          setFilters((prev) => ({
            ...prev,
            [key]: prev[key].includes(value) ? prev[key].filter((v) => v !== value) : [...prev[key], value]
          }));
        };
        return /* @__PURE__ */ jsxs6("div", { ref, className: cn("w-full", className), ...props, children: [
          /* @__PURE__ */ jsxs6(
            Button,
            {
              variant: "outline",
              onClick: () => setIsOpen(!isOpen),
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsx13(SlidersHorizontal, { className: "w-4 h-4" }),
                lang === "es" ? "Filtros" : "Filters",
                (filters.theme.length > 0 || filters.difficulty.length > 0) && /* @__PURE__ */ jsx13(Badge, { variant: "tropical", className: "ml-1", children: filters.theme.length + filters.difficulty.length })
              ]
            }
          ),
          isOpen && /* @__PURE__ */ jsxs6("div", { className: "mt-4 p-4 bg-white rounded-xl shadow-lg border border-tropical-primary/10", children: [
            /* @__PURE__ */ jsxs6("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ jsx13("h3", { className: "font-semibold text-tropical-text", children: lang === "es" ? "Filtros avanzados" : "Advanced filters" }),
              /* @__PURE__ */ jsx13("button", { onClick: () => setIsOpen(false), className: "p-1 hover:bg-tropical-primary/10 rounded", children: /* @__PURE__ */ jsx13(X, { className: "w-4 h-4" }) })
            ] }),
            /* @__PURE__ */ jsxs6("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxs6("div", { children: [
                /* @__PURE__ */ jsx13("label", { className: "block text-sm font-medium text-tropical-text mb-2", children: lang === "es" ? "Tem\xE1tica" : "Theme" }),
                /* @__PURE__ */ jsx13("div", { className: "flex flex-wrap gap-2", children: themes.map((theme) => /* @__PURE__ */ jsx13(
                  "button",
                  {
                    onClick: () => toggleArrayFilter("theme", theme.value),
                    className: cn(
                      "px-3 py-1.5 rounded-full text-sm transition-colors",
                      filters.theme.includes(theme.value) ? "bg-tropical-primary text-white" : "bg-tropical-card text-tropical-text hover:bg-tropical-primary/20"
                    ),
                    children: theme.label
                  },
                  theme.value
                )) })
              ] }),
              /* @__PURE__ */ jsxs6("div", { children: [
                /* @__PURE__ */ jsx13("label", { className: "block text-sm font-medium text-tropical-text mb-2", children: lang === "es" ? "Dificultad" : "Difficulty" }),
                /* @__PURE__ */ jsx13("div", { className: "flex flex-wrap gap-2", children: difficulties.map((diff) => /* @__PURE__ */ jsx13(
                  "button",
                  {
                    onClick: () => toggleArrayFilter("difficulty", diff.value),
                    className: cn(
                      "px-3 py-1.5 rounded-full text-sm transition-colors",
                      filters.difficulty.includes(diff.value) ? "bg-tropical-primary text-white" : "bg-tropical-card text-tropical-text hover:bg-tropical-primary/20"
                    ),
                    children: diff.label
                  },
                  diff.value
                )) })
              ] }),
              /* @__PURE__ */ jsxs6("div", { children: [
                /* @__PURE__ */ jsx13("label", { className: "block text-sm font-medium text-tropical-text mb-2", children: lang === "es" ? "Ciudad" : "City" }),
                /* @__PURE__ */ jsx13(
                  "input",
                  {
                    type: "text",
                    value: filters.city,
                    onChange: (e) => setFilters((prev) => ({ ...prev, city: e.target.value })),
                    placeholder: lang === "es" ? "Ej: Madrid" : "E.g: London",
                    className: "w-full px-3 py-2 rounded-lg border border-tropical-primary/20 focus:border-tropical-primary focus:outline-none"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs6("div", { className: "flex gap-2 pt-2", children: [
                /* @__PURE__ */ jsx13(Button, { variant: "ghost", onClick: handleReset, className: "flex-1", children: lang === "es" ? "Resetear" : "Reset" }),
                /* @__PURE__ */ jsx13(Button, { variant: "default", onClick: handleApply, className: "flex-1", children: lang === "es" ? "Aplicar" : "Apply" })
              ] })
            ] })
          ] })
        ] });
      }
    );
    AdvancedFilters.displayName = "AdvancedFilters";
  }
});

// src/components/interactive/AuthStatus.tsx
var AuthStatus_exports = {};
__export(AuthStatus_exports, {
  AuthStatus: () => AuthStatus
});
import * as React13 from "react";
import { User, LogIn, LogOut, Heart as Heart2, Settings } from "lucide-react";
import { jsx as jsx14, jsxs as jsxs7 } from "react/jsx-runtime";
var AuthStatus;
var init_AuthStatus = __esm({
  "src/components/interactive/AuthStatus.tsx"() {
    "use strict";
    init_cn();
    init_Button();
    AuthStatus = React13.forwardRef(
      ({ className, lang = "es", user = null, onLogin, onLogout, ...props }, ref) => {
        if (user) {
          return /* @__PURE__ */ jsxs7("div", { ref, className: cn("flex items-center gap-3", className), ...props, children: [
            /* @__PURE__ */ jsxs7(
              "a",
              {
                href: `/${lang}/dashboard`,
                className: "flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-tropical-primary/10 transition-colors",
                children: [
                  /* @__PURE__ */ jsx14(Heart2, { className: "w-4 h-4 text-tropical-primary" }),
                  /* @__PURE__ */ jsx14("span", { className: "text-sm font-medium text-tropical-text hidden sm:inline", children: lang === "es" ? "Mis favoritos" : "Favorites" })
                ]
              }
            ),
            /* @__PURE__ */ jsx14(
              "a",
              {
                href: `/${lang}/dashboard`,
                className: "flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-tropical-primary/10 transition-colors",
                children: /* @__PURE__ */ jsx14(Settings, { className: "w-4 h-4 text-tropical-primary" })
              }
            ),
            /* @__PURE__ */ jsxs7("div", { className: "flex items-center gap-2 pl-3 border-l border-tropical-primary/20", children: [
              /* @__PURE__ */ jsx14("div", { className: "w-8 h-8 rounded-full bg-tropical-primary flex items-center justify-center", children: user.avatar ? /* @__PURE__ */ jsx14("img", { src: user.avatar, alt: user.name || "", className: "w-full h-full rounded-full object-cover" }) : /* @__PURE__ */ jsx14(User, { className: "w-4 h-4 text-white" }) }),
              /* @__PURE__ */ jsx14("span", { className: "text-sm font-medium text-tropical-text hidden sm:inline", children: user.name || user.email })
            ] }),
            /* @__PURE__ */ jsx14(Button, { variant: "ghost", size: "sm", onClick: onLogout, className: "text-tropical-text/60", children: /* @__PURE__ */ jsx14(LogOut, { className: "w-4 h-4" }) })
          ] });
        }
        return /* @__PURE__ */ jsxs7("div", { ref, className: cn("flex items-center gap-2", className), ...props, children: [
          /* @__PURE__ */ jsxs7(Button, { variant: "ghost", onClick: onLogin, className: "text-tropical-text", children: [
            /* @__PURE__ */ jsx14(LogIn, { className: "w-4 h-4 mr-2" }),
            lang === "es" ? "Iniciar sesi\xF3n" : "Login"
          ] }),
          /* @__PURE__ */ jsx14(Button, { variant: "default", onClick: onLogin, children: lang === "es" ? "Registrarse" : "Sign up" })
        ] });
      }
    );
    AuthStatus.displayName = "AuthStatus";
  }
});

// src/components/interactive/BookingWidget.tsx
var BookingWidget_exports = {};
__export(BookingWidget_exports, {
  BookingWidget: () => BookingWidget
});
import * as React14 from "react";
import { Calendar, Clock as Clock2, Users as Users3, CreditCard } from "lucide-react";
import { jsx as jsx15, jsxs as jsxs8 } from "react/jsx-runtime";
var BookingWidget;
var init_BookingWidget = __esm({
  "src/components/interactive/BookingWidget.tsx"() {
    "use strict";
    init_cn();
    init_Button();
    BookingWidget = React14.forwardRef(
      ({ className, lang = "es", room, onBook, ...props }, ref) => {
        const [selectedDate, setSelectedDate] = React14.useState("");
        const [selectedTime, setSelectedTime] = React14.useState("");
        const [players, setPlayers] = React14.useState(room?.minPlayers || 2);
        const [step, setStep] = React14.useState(1);
        const today = /* @__PURE__ */ new Date();
        const dates = Array.from({ length: 14 }, (_, i) => {
          const date = new Date(today);
          date.setDate(today.getDate() + i);
          return {
            value: date.toISOString().split("T")[0],
            label: date.toLocaleDateString(lang === "es" ? "es-ES" : "en-GB", { weekday: "short", day: "numeric" })
          };
        });
        const times = [
          { time: "10:00", available: true },
          { time: "11:30", available: true },
          { time: "13:00", available: false },
          { time: "14:30", available: true },
          { time: "16:00", available: true },
          { time: "17:30", available: true },
          { time: "19:00", available: false },
          { time: "20:30", available: true }
        ];
        const handleBook = () => {
          if (selectedDate && selectedTime) {
            onBook?.({ date: selectedDate, time: selectedTime, players });
          }
        };
        return /* @__PURE__ */ jsxs8(
          "div",
          {
            ref,
            className: cn("bg-white rounded-2xl shadow-lg p-5 border border-tropical-primary/10", className),
            ...props,
            children: [
              /* @__PURE__ */ jsxs8("div", { className: "flex items-baseline justify-between mb-4", children: [
                /* @__PURE__ */ jsx15("h3", { className: "text-lg font-bold text-tropical-text", children: lang === "es" ? "Reservar" : "Book" }),
                room && /* @__PURE__ */ jsxs8("p", { className: "text-2xl font-bold text-tropical-primary", children: [
                  room.price,
                  "\u20AC",
                  /* @__PURE__ */ jsx15("span", { className: "text-sm font-normal text-tropical-text/60", children: lang === "es" ? " / persona" : " / person" })
                ] })
              ] }),
              /* @__PURE__ */ jsxs8("div", { className: "space-y-4", children: [
                /* @__PURE__ */ jsxs8("div", { children: [
                  /* @__PURE__ */ jsxs8("label", { className: "flex items-center gap-2 text-sm font-medium text-tropical-text mb-2", children: [
                    /* @__PURE__ */ jsx15(Calendar, { className: "w-4 h-4 text-tropical-primary" }),
                    lang === "es" ? "Fecha" : "Date"
                  ] }),
                  /* @__PURE__ */ jsx15("div", { className: "flex gap-2 overflow-x-auto pb-2", children: dates.map((date) => /* @__PURE__ */ jsx15(
                    "button",
                    {
                      onClick: () => {
                        setSelectedDate(date.value);
                        setStep(2);
                      },
                      className: cn(
                        "flex-shrink-0 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                        selectedDate === date.value ? "bg-tropical-primary text-white" : "bg-tropical-card text-tropical-text hover:bg-tropical-primary/20"
                      ),
                      children: date.label
                    },
                    date.value
                  )) })
                ] }),
                selectedDate && /* @__PURE__ */ jsxs8("div", { children: [
                  /* @__PURE__ */ jsxs8("label", { className: "flex items-center gap-2 text-sm font-medium text-tropical-text mb-2", children: [
                    /* @__PURE__ */ jsx15(Clock2, { className: "w-4 h-4 text-tropical-primary" }),
                    lang === "es" ? "Hora" : "Time"
                  ] }),
                  /* @__PURE__ */ jsx15("div", { className: "grid grid-cols-4 gap-2", children: times.map((slot) => /* @__PURE__ */ jsx15(
                    "button",
                    {
                      onClick: () => slot.available && setSelectedTime(slot.time),
                      disabled: !slot.available,
                      className: cn(
                        "px-2 py-2 rounded-lg text-sm font-medium transition-colors",
                        selectedTime === slot.time ? "bg-tropical-primary text-white" : slot.available ? "bg-tropical-card text-tropical-text hover:bg-tropical-primary/20" : "bg-gray-100 text-gray-400 cursor-not-allowed"
                      ),
                      children: slot.time
                    },
                    slot.time
                  )) })
                ] }),
                selectedTime && /* @__PURE__ */ jsxs8("div", { children: [
                  /* @__PURE__ */ jsxs8("label", { className: "flex items-center gap-2 text-sm font-medium text-tropical-text mb-2", children: [
                    /* @__PURE__ */ jsx15(Users3, { className: "w-4 h-4 text-tropical-primary" }),
                    lang === "es" ? "Jugadores" : "Players"
                  ] }),
                  /* @__PURE__ */ jsxs8("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsx15(
                      "button",
                      {
                        onClick: () => setPlayers((p) => Math.max(room?.minPlayers || 1, p - 1)),
                        className: "w-10 h-10 rounded-lg bg-tropical-card text-tropical-text font-bold hover:bg-tropical-primary/20 transition-colors",
                        children: "-"
                      }
                    ),
                    /* @__PURE__ */ jsx15("span", { className: "text-xl font-bold text-tropical-text w-12 text-center", children: players }),
                    /* @__PURE__ */ jsx15(
                      "button",
                      {
                        onClick: () => setPlayers((p) => Math.min(room?.maxPlayers || 10, p + 1)),
                        className: "w-10 h-10 rounded-lg bg-tropical-card text-tropical-text font-bold hover:bg-tropical-primary/20 transition-colors",
                        children: "+"
                      }
                    )
                  ] })
                ] }),
                selectedDate && selectedTime && room && /* @__PURE__ */ jsxs8("div", { className: "pt-4 border-t border-tropical-primary/10", children: [
                  /* @__PURE__ */ jsxs8("div", { className: "flex justify-between text-sm mb-4", children: [
                    /* @__PURE__ */ jsxs8("span", { className: "text-tropical-text/60", children: [
                      room.price,
                      "\u20AC \xD7 ",
                      players,
                      " ",
                      lang === "es" ? "personas" : "players"
                    ] }),
                    /* @__PURE__ */ jsxs8("span", { className: "font-bold text-tropical-text", children: [
                      room.price * players,
                      "\u20AC"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs8(Button, { variant: "cta", className: "w-full", onClick: handleBook, children: [
                    /* @__PURE__ */ jsx15(CreditCard, { className: "w-4 h-4 mr-2" }),
                    lang === "es" ? "Continuar al pago" : "Continue to payment"
                  ] })
                ] })
              ] })
            ]
          }
        );
      }
    );
    BookingWidget.displayName = "BookingWidget";
  }
});

// src/components/interactive/ChatWidget.tsx
var ChatWidget_exports = {};
__export(ChatWidget_exports, {
  ChatWidget: () => ChatWidget
});
import * as React15 from "react";
import { MessageCircle, X as X2, Send, Minimize2 } from "lucide-react";
import { Fragment, jsx as jsx16, jsxs as jsxs9 } from "react/jsx-runtime";
var ChatWidget;
var init_ChatWidget = __esm({
  "src/components/interactive/ChatWidget.tsx"() {
    "use strict";
    init_cn();
    init_Button();
    ChatWidget = React15.forwardRef(
      ({ className, lang = "es", roomName, roomId, ...props }, ref) => {
        const [isOpen, setIsOpen] = React15.useState(false);
        const [isMinimized, setIsMinimized] = React15.useState(false);
        const [message, setMessage] = React15.useState("");
        const [messages, setMessages] = React15.useState([
          {
            id: "1",
            text: lang === "es" ? "\xA1Hola! \xBFTienes alguna pregunta sobre esta sala?" : "Hi! Do you have any questions about this room?",
            isUser: false,
            timestamp: /* @__PURE__ */ new Date()
          }
        ]);
        const messagesEndRef = React15.useRef(null);
        const scrollToBottom = () => {
          messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        };
        React15.useEffect(() => {
          scrollToBottom();
        }, [messages]);
        const handleSend = () => {
          if (!message.trim()) return;
          const newMessage = {
            id: Date.now().toString(),
            text: message,
            isUser: true,
            timestamp: /* @__PURE__ */ new Date()
          };
          setMessages((prev) => [...prev, newMessage]);
          setMessage("");
          setTimeout(() => {
            const response = {
              id: (Date.now() + 1).toString(),
              text: lang === "es" ? "Gracias por tu mensaje. Un miembro de nuestro equipo te responder\xE1 pronto." : "Thanks for your message. A team member will reply soon.",
              isUser: false,
              timestamp: /* @__PURE__ */ new Date()
            };
            setMessages((prev) => [...prev, response]);
          }, 1e3);
        };
        if (!isOpen) {
          return /* @__PURE__ */ jsx16("div", { ref, className: cn("fixed bottom-6 right-6 z-50", className), ...props, children: /* @__PURE__ */ jsx16(
            Button,
            {
              variant: "default",
              size: "icon",
              className: "w-14 h-14 rounded-full shadow-lg bg-tropical-primary hover:bg-tropical-primary/90",
              onClick: () => setIsOpen(true),
              children: /* @__PURE__ */ jsx16(MessageCircle, { className: "w-6 h-6 text-white" })
            }
          ) });
        }
        return /* @__PURE__ */ jsxs9(
          "div",
          {
            ref,
            className: cn(
              "fixed bottom-6 right-6 z-50 bg-white rounded-2xl shadow-2xl border border-tropical-primary/10 overflow-hidden",
              isMinimized ? "w-16 h-16" : "w-80 sm:w-96 h-[500px] flex flex-col",
              className
            ),
            ...props,
            children: [
              /* @__PURE__ */ jsx16("div", { className: "bg-tropical-primary p-4 flex items-center justify-between", children: isMinimized ? /* @__PURE__ */ jsx16(
                "button",
                {
                  onClick: () => setIsMinimized(false),
                  className: "w-full h-full flex items-center justify-center",
                  children: /* @__PURE__ */ jsx16(MessageCircle, { className: "w-6 h-6 text-white" })
                }
              ) : /* @__PURE__ */ jsxs9(Fragment, { children: [
                /* @__PURE__ */ jsxs9("div", { children: [
                  /* @__PURE__ */ jsx16("h4", { className: "text-white font-bold", children: roomName || (lang === "es" ? "Chat de ayuda" : "Support Chat") }),
                  /* @__PURE__ */ jsx16("p", { className: "text-white/70 text-xs", children: lang === "es" ? "Respuesta en minutos" : "Reply in minutes" })
                ] }),
                /* @__PURE__ */ jsxs9("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsx16(
                    "button",
                    {
                      onClick: () => setIsMinimized(true),
                      className: "p-2 hover:bg-white/20 rounded-lg transition-colors",
                      children: /* @__PURE__ */ jsx16(Minimize2, { className: "w-4 h-4 text-white" })
                    }
                  ),
                  /* @__PURE__ */ jsx16(
                    "button",
                    {
                      onClick: () => setIsOpen(false),
                      className: "p-2 hover:bg-white/20 rounded-lg transition-colors",
                      children: /* @__PURE__ */ jsx16(X2, { className: "w-4 h-4 text-white" })
                    }
                  )
                ] })
              ] }) }),
              !isMinimized && /* @__PURE__ */ jsxs9(Fragment, { children: [
                /* @__PURE__ */ jsxs9("div", { className: "flex-1 overflow-y-auto p-4 space-y-4", children: [
                  messages.map((msg) => /* @__PURE__ */ jsx16(
                    "div",
                    {
                      className: cn(
                        "flex",
                        msg.isUser ? "justify-end" : "justify-start"
                      ),
                      children: /* @__PURE__ */ jsx16(
                        "div",
                        {
                          className: cn(
                            "max-w-[80%] px-4 py-2 rounded-2xl text-sm",
                            msg.isUser ? "bg-tropical-primary text-white rounded-br-md" : "bg-tropical-card text-tropical-text rounded-bl-md"
                          ),
                          children: msg.text
                        }
                      )
                    },
                    msg.id
                  )),
                  /* @__PURE__ */ jsx16("div", { ref: messagesEndRef })
                ] }),
                /* @__PURE__ */ jsx16("div", { className: "p-4 border-t border-tropical-primary/10", children: /* @__PURE__ */ jsxs9("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsx16(
                    "input",
                    {
                      type: "text",
                      value: message,
                      onChange: (e) => setMessage(e.target.value),
                      onKeyDown: (e) => e.key === "Enter" && handleSend(),
                      placeholder: lang === "es" ? "Escribe un mensaje..." : "Type a message...",
                      className: "flex-1 px-4 py-2 rounded-xl bg-tropical-card text-tropical-text text-sm outline-none focus:ring-2 focus:ring-tropical-primary/30"
                    }
                  ),
                  /* @__PURE__ */ jsx16(Button, { variant: "default", size: "icon", onClick: handleSend, children: /* @__PURE__ */ jsx16(Send, { className: "w-4 h-4" }) })
                ] }) })
              ] })
            ]
          }
        );
      }
    );
    ChatWidget.displayName = "ChatWidget";
  }
});

// src/components/interactive/MapSearch.tsx
var MapSearch_exports = {};
__export(MapSearch_exports, {
  MapSearch: () => MapSearch
});
import * as React16 from "react";
import { MapPin as MapPin3, Navigation, ZoomIn, ZoomOut } from "lucide-react";
import { jsx as jsx17, jsxs as jsxs10 } from "react/jsx-runtime";
var MapSearch;
var init_MapSearch = __esm({
  "src/components/interactive/MapSearch.tsx"() {
    "use strict";
    init_cn();
    init_Button();
    MapSearch = React16.forwardRef(
      ({ className, lang = "es", markers = [], center = [40.4168, -3.7038], zoom = 12, onMarkerClick, ...props }, ref) => {
        const mapRef = React16.useRef(null);
        const [mapZoom, setMapZoom] = React16.useState(zoom);
        const [selectedMarker, setSelectedMarker] = React16.useState(null);
        const defaultMarkers = markers.length > 0 ? markers : [
          { id: "1", name: "Escape Room Madrid Centro", lat: 40.4168, lng: -3.7038, city: "Madrid", price: 25, rating: 4.8 },
          { id: "2", name: "Adventure Escape", lat: 40.4298, lng: -3.6898, city: "Madrid", price: 22, rating: 4.6 },
          { id: "3", name: "Mystery Rooms", lat: 40.4088, lng: -3.7158, city: "Madrid", price: 28, rating: 4.9 }
        ];
        const handleZoomIn = () => setMapZoom((z) => Math.min(z + 2, 18));
        const handleZoomOut = () => setMapZoom((z) => Math.max(z - 2, 5));
        return /* @__PURE__ */ jsxs10(
          "div",
          {
            ref,
            className: cn("relative w-full h-full min-h-[400px] bg-tropical-card rounded-2xl overflow-hidden", className),
            ...props,
            children: [
              /* @__PURE__ */ jsxs10("div", { ref: mapRef, className: "absolute inset-0 bg-gradient-to-br from-tropical-secondary/20 to-tropical-primary/20", children: [
                /* @__PURE__ */ jsx17("div", { className: "absolute inset-0", style: {
                  backgroundImage: `
              radial-gradient(circle at 30% 40%, rgba(77, 184, 168, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(0, 151, 178, 0.1) 0%, transparent 50%)
            `
                } }),
                defaultMarkers.map((marker) => /* @__PURE__ */ jsx17(
                  "button",
                  {
                    onClick: () => {
                      setSelectedMarker(marker.id);
                      onMarkerClick?.(marker);
                    },
                    className: cn(
                      "absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200",
                      selectedMarker === marker.id ? "z-20 scale-110" : "z-10 hover:scale-105"
                    ),
                    style: {
                      left: `${30 + (marker.lng + 3.7) * 100}%`,
                      top: `${50 - (marker.lat - 40.4) * 200}%`
                    },
                    children: /* @__PURE__ */ jsx17(
                      "div",
                      {
                        className: cn(
                          "px-3 py-1.5 rounded-full shadow-lg text-sm font-bold whitespace-nowrap",
                          selectedMarker === marker.id ? "bg-tropical-primary text-white" : "bg-white text-tropical-text hover:bg-tropical-primary hover:text-white"
                        ),
                        children: /* @__PURE__ */ jsxs10("span", { className: "flex items-center gap-1", children: [
                          /* @__PURE__ */ jsx17(MapPin3, { className: "w-3.5 h-3.5" }),
                          marker.price,
                          "\u20AC"
                        ] })
                      }
                    )
                  },
                  marker.id
                )),
                /* @__PURE__ */ jsx17("div", { className: "absolute bottom-4 left-4 right-4 flex justify-center", children: /* @__PURE__ */ jsxs10("div", { className: "bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg flex items-center gap-3", children: [
                  /* @__PURE__ */ jsx17(Navigation, { className: "w-4 h-4 text-tropical-primary" }),
                  /* @__PURE__ */ jsx17("span", { className: "text-sm text-tropical-text font-medium", children: lang === "es" ? "Arrastra para mover el mapa" : "Drag to move the map" })
                ] }) })
              ] }),
              /* @__PURE__ */ jsxs10("div", { className: "absolute top-4 right-4 flex flex-col gap-2", children: [
                /* @__PURE__ */ jsx17(Button, { variant: "default", size: "icon", onClick: handleZoomIn, className: "bg-white text-tropical-text hover:bg-tropical-primary hover:text-white", children: /* @__PURE__ */ jsx17(ZoomIn, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ jsx17(Button, { variant: "default", size: "icon", onClick: handleZoomOut, className: "bg-white text-tropical-text hover:bg-tropical-primary hover:text-white", children: /* @__PURE__ */ jsx17(ZoomOut, { className: "w-4 h-4" }) })
              ] }),
              selectedMarker && /* @__PURE__ */ jsx17("div", { className: "absolute bottom-20 left-4 right-4 bg-white rounded-xl shadow-lg p-4 animate-slide-up", children: /* @__PURE__ */ jsxs10("div", { className: "flex items-start justify-between", children: [
                /* @__PURE__ */ jsxs10("div", { children: [
                  /* @__PURE__ */ jsx17("h4", { className: "font-bold text-tropical-text", children: defaultMarkers.find((m) => m.id === selectedMarker)?.name }),
                  /* @__PURE__ */ jsx17("p", { className: "text-sm text-tropical-text/60", children: defaultMarkers.find((m) => m.id === selectedMarker)?.city })
                ] }),
                /* @__PURE__ */ jsxs10("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxs10("p", { className: "text-lg font-bold text-tropical-primary", children: [
                    defaultMarkers.find((m) => m.id === selectedMarker)?.price,
                    "\u20AC"
                  ] }),
                  /* @__PURE__ */ jsxs10("p", { className: "text-xs text-tropical-text/60", children: [
                    defaultMarkers.find((m) => m.id === selectedMarker)?.rating,
                    " \u2605"
                  ] })
                ] })
              ] }) })
            ]
          }
        );
      }
    );
    MapSearch.displayName = "MapSearch";
  }
});

// src/components/interactive/UserDashboard.tsx
var UserDashboard_exports = {};
__export(UserDashboard_exports, {
  UserDashboard: () => UserDashboard
});
import * as React17 from "react";
import { Heart as Heart3, Calendar as Calendar2, ChevronRight, User as User2, Settings as Settings2, LogOut as LogOut2 } from "lucide-react";
import { jsx as jsx18, jsxs as jsxs11 } from "react/jsx-runtime";
var UserDashboard;
var init_UserDashboard = __esm({
  "src/components/interactive/UserDashboard.tsx"() {
    "use strict";
    init_cn();
    init_Button();
    init_Badge();
    UserDashboard = React17.forwardRef(
      ({ className, lang = "es", user, bookings = [], favoritesCount = 0, onLogout, ...props }, ref) => {
        const [activeTab, setActiveTab] = React17.useState("bookings");
        const defaultBookings = bookings.length > 0 ? bookings : [
          {
            id: "1",
            roomName: lang === "es" ? "La Mansi\xF3n Encantada" : "The Haunted Mansion",
            date: "2026-04-15",
            time: "18:00",
            status: "upcoming"
          },
          {
            id: "2",
            roomName: lang === "es" ? "El Secreto del Fara\xF3n" : "The Pharaoh's Secret",
            date: "2026-03-20",
            time: "16:30",
            status: "completed"
          }
        ];
        const tabs = [
          { id: "bookings", label: lang === "es" ? "Reservas" : "Bookings", icon: Calendar2 },
          { id: "favorites", label: lang === "es" ? "Favoritos" : "Favorites", icon: Heart3 },
          { id: "settings", label: lang === "es" ? "Ajustes" : "Settings", icon: Settings2 }
        ];
        return /* @__PURE__ */ jsxs11("div", { ref, className: cn("bg-white rounded-2xl shadow-lg overflow-hidden", className), ...props, children: [
          /* @__PURE__ */ jsx18("div", { className: "bg-gradient-to-r from-tropical-primary to-tropical-secondary p-6", children: /* @__PURE__ */ jsxs11("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsx18("div", { className: "w-16 h-16 rounded-full bg-white/20 flex items-center justify-center", children: user?.avatar ? /* @__PURE__ */ jsx18("img", { src: user.avatar, alt: user.name || "", className: "w-full h-full rounded-full object-cover" }) : /* @__PURE__ */ jsx18(User2, { className: "w-8 h-8 text-white" }) }),
            /* @__PURE__ */ jsxs11("div", { children: [
              /* @__PURE__ */ jsx18("h2", { className: "text-xl font-bold text-white", children: user?.name || (lang === "es" ? "Usuario" : "User") }),
              /* @__PURE__ */ jsx18("p", { className: "text-white/70 text-sm", children: user?.email || "email@example.com" })
            ] })
          ] }) }),
          /* @__PURE__ */ jsx18("div", { className: "flex border-b border-tropical-primary/10", children: tabs.map((tab) => /* @__PURE__ */ jsxs11(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: cn(
                "flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors",
                activeTab === tab.id ? "text-tropical-primary border-b-2 border-tropical-primary" : "text-tropical-text/60 hover:text-tropical-text"
              ),
              children: [
                /* @__PURE__ */ jsx18(tab.icon, { className: "w-4 h-4" }),
                tab.label,
                tab.id === "favorites" && favoritesCount > 0 && /* @__PURE__ */ jsx18(Badge, { variant: "tropical", className: "ml-1", children: favoritesCount })
              ]
            },
            tab.id
          )) }),
          /* @__PURE__ */ jsxs11("div", { className: "p-4", children: [
            activeTab === "bookings" && /* @__PURE__ */ jsxs11("div", { className: "space-y-3", children: [
              defaultBookings.map((booking) => /* @__PURE__ */ jsxs11(
                "div",
                {
                  className: "flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors",
                  children: [
                    /* @__PURE__ */ jsxs11("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsx18("div", { className: cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        booking.status === "upcoming" ? "bg-tropical-primary/20" : booking.status === "completed" ? "bg-green-100" : "bg-red-100"
                      ), children: /* @__PURE__ */ jsx18(Calendar2, { className: cn(
                        "w-5 h-5",
                        booking.status === "upcoming" ? "text-tropical-primary" : booking.status === "completed" ? "text-green-600" : "text-red-600"
                      ) }) }),
                      /* @__PURE__ */ jsxs11("div", { children: [
                        /* @__PURE__ */ jsx18("p", { className: "font-medium text-tropical-text", children: booking.roomName }),
                        /* @__PURE__ */ jsxs11("p", { className: "text-xs text-tropical-text/60", children: [
                          booking.date,
                          " \u2022 ",
                          booking.time
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsx18(
                      Badge,
                      {
                        variant: booking.status === "upcoming" ? "tropical" : booking.status === "completed" ? "success" : "destructive",
                        children: booking.status === "upcoming" ? lang === "es" ? "Pr\xF3xima" : "Upcoming" : booking.status === "completed" ? lang === "es" ? "Completada" : "Completed" : lang === "es" ? "Cancelada" : "Cancelled"
                      }
                    )
                  ]
                },
                booking.id
              )),
              /* @__PURE__ */ jsxs11(Button, { variant: "ghost", className: "w-full justify-between", children: [
                lang === "es" ? "Ver todas las reservas" : "View all bookings",
                /* @__PURE__ */ jsx18(ChevronRight, { className: "w-4 h-4" })
              ] })
            ] }),
            activeTab === "favorites" && /* @__PURE__ */ jsxs11("div", { className: "text-center py-8", children: [
              /* @__PURE__ */ jsx18(Heart3, { className: "w-12 h-12 text-tropical-primary/40 mx-auto mb-3" }),
              /* @__PURE__ */ jsx18("p", { className: "text-tropical-text/60", children: favoritesCount > 0 ? lang === "es" ? `${favoritesCount} salas favoritas` : `${favoritesCount} favorite rooms` : lang === "es" ? "A\xFAn no tienes favoritos" : "No favorites yet" }),
              /* @__PURE__ */ jsx18(Button, { variant: "outline", className: "mt-4", children: lang === "es" ? "Explorar salas" : "Explore rooms" })
            ] }),
            activeTab === "settings" && /* @__PURE__ */ jsxs11("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxs11("button", { className: "w-full flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors", children: [
                /* @__PURE__ */ jsx18("span", { className: "text-tropical-text", children: lang === "es" ? "Editar perfil" : "Edit profile" }),
                /* @__PURE__ */ jsx18(ChevronRight, { className: "w-4 h-4 text-tropical-text/40" })
              ] }),
              /* @__PURE__ */ jsxs11("button", { className: "w-full flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors", children: [
                /* @__PURE__ */ jsx18("span", { className: "text-tropical-text", children: lang === "es" ? "Notificaciones" : "Notifications" }),
                /* @__PURE__ */ jsx18(ChevronRight, { className: "w-4 h-4 text-tropical-text/40" })
              ] }),
              /* @__PURE__ */ jsxs11("button", { className: "w-full flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors", children: [
                /* @__PURE__ */ jsx18("span", { className: "text-tropical-text", children: lang === "es" ? "M\xE9todos de pago" : "Payment methods" }),
                /* @__PURE__ */ jsx18(ChevronRight, { className: "w-4 h-4 text-tropical-text/40" })
              ] }),
              /* @__PURE__ */ jsx18("div", { className: "pt-4 border-t border-tropical-primary/10", children: /* @__PURE__ */ jsxs11(Button, { variant: "ghost", onClick: onLogout, className: "w-full text-red-500 hover:text-red-600 hover:bg-red-50", children: [
                /* @__PURE__ */ jsx18(LogOut2, { className: "w-4 h-4 mr-2" }),
                lang === "es" ? "Cerrar sesi\xF3n" : "Logout"
              ] }) })
            ] })
          ] })
        ] });
      }
    );
    UserDashboard.displayName = "UserDashboard";
  }
});

// src/components/ui/index.ts
init_Button();
init_Badge();

// src/components/ui/Card.tsx
init_cn();
import * as React2 from "react";
import { jsx as jsx3 } from "react/jsx-runtime";
var Card = React2.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx3(
  "div",
  {
    ref,
    className: cn(
      "rounded-xl bg-white text-tropical-text shadow-sm border border-tropical-secondary/10 hover:shadow-md transition-shadow duration-300",
      className
    ),
    ...props
  }
));
Card.displayName = "Card";
var CardHeader = React2.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx3(
  "div",
  {
    ref,
    className: cn("flex flex-col space-y-1.5 p-6", className),
    ...props
  }
));
CardHeader.displayName = "CardHeader";
var CardTitle = React2.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx3(
  "h3",
  {
    ref,
    className: cn(
      "text-2xl font-serif font-bold leading-none tracking-tight text-tropical-primary",
      className
    ),
    ...props
  }
));
CardTitle.displayName = "CardTitle";
var CardDescription = React2.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx3(
  "p",
  {
    ref,
    className: cn("text-sm text-tropical-text/60", className),
    ...props
  }
));
CardDescription.displayName = "CardDescription";
var CardContent = React2.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx3("div", { ref, className: cn("p-6 pt-0", className), ...props }));
CardContent.displayName = "CardContent";
var CardFooter = React2.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx3(
  "div",
  {
    ref,
    className: cn("flex items-center p-6 pt-0", className),
    ...props
  }
));
CardFooter.displayName = "CardFooter";

// src/components/ui/Input.tsx
init_cn();
import * as React3 from "react";
import { jsx as jsx4, jsxs } from "react/jsx-runtime";
var Input = React3.forwardRef(
  ({ className, type, label, error, icon, ...props }, ref) => {
    return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1.5 sm:gap-2 w-full", children: [
      label && /* @__PURE__ */ jsx4("label", { className: "text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground/40 ml-1", children: label }),
      /* @__PURE__ */ jsxs("div", { className: "relative group flex items-center", children: [
        icon && /* @__PURE__ */ jsx4("div", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-foreground/30 group-focus-within:text-tropical-primary transition-colors pointer-events-none z-[1]", children: icon }),
        /* @__PURE__ */ jsx4(
          "input",
          {
            type,
            className: cn(
              "flex h-11 sm:h-12 w-full rounded-xl sm:rounded-2xl border border-input bg-white px-3 py-2 text-base sm:text-sm shadow-sm transition-all file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tropical-primary/20 focus-visible:border-tropical-primary disabled:cursor-not-allowed disabled:opacity-50 touch-manipulation",
              icon ? "pl-10" : "",
              error ? "border-destructive focus-visible:ring-destructive/20" : "",
              className
            ),
            style: { fontSize: "16px" },
            ref,
            ...props
          }
        )
      ] }),
      error && /* @__PURE__ */ jsx4("span", { className: "text-[10px] text-destructive font-bold uppercase tracking-tight ml-1", children: error })
    ] });
  }
);
Input.displayName = "Input";

// src/components/ui/Table.tsx
init_cn();
import * as React4 from "react";
import { jsx as jsx5 } from "react/jsx-runtime";
var Table = React4.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx5("div", { className: "relative w-full overflow-auto", children: /* @__PURE__ */ jsx5(
  "table",
  {
    ref,
    className: cn("w-full caption-bottom text-sm", className),
    ...props
  }
) }));
Table.displayName = "Table";
var TableHeader = React4.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx5("thead", { ref, className: cn("[&_tr]:border-b", className), ...props }));
TableHeader.displayName = "TableHeader";
var TableBody = React4.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx5(
  "tbody",
  {
    ref,
    className: cn("[&_tr:last-child]:border-0", className),
    ...props
  }
));
TableBody.displayName = "TableBody";
var TableFooter = React4.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx5(
  "tfoot",
  {
    ref,
    className: cn(
      "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
      className
    ),
    ...props
  }
));
TableFooter.displayName = "TableFooter";
var TableRow = React4.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx5(
  "tr",
  {
    ref,
    className: cn(
      "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
      className
    ),
    ...props
  }
));
TableRow.displayName = "TableRow";
var TableHead = React4.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx5(
  "th",
  {
    ref,
    className: cn(
      "h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    ),
    ...props
  }
));
TableHead.displayName = "TableHead";
var TableCell = React4.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx5(
  "td",
  {
    ref,
    className: cn(
      "p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    ),
    ...props
  }
));
TableCell.displayName = "TableCell";
var TableCaption = React4.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx5(
  "caption",
  {
    ref,
    className: cn("mt-4 text-sm text-muted-foreground", className),
    ...props
  }
));
TableCaption.displayName = "TableCaption";

// src/components/layout/index.ts
init_SectionTitle();
init_SectionContainer();
init_Container();

// src/components/content/index.ts
init_GameCard();
init_GameGrid();
init_HeroBanner();
init_HeroSearchBar();

// src/components/interactive/index.ts
init_AdvancedFilters();
init_AuthStatus();
init_BookingWidget();
init_ChatWidget();
init_MapSearch();
init_UserDashboard();

// src/component-registry.ts
import * as React18 from "react";
var registry = [
  {
    name: "Hero Banner",
    slug: "hero-banner",
    component: React18.lazy(() => Promise.resolve().then(() => (init_HeroBanner(), HeroBanner_exports)).then((m) => ({ default: m.HeroBanner }))),
    defaultProps: {
      title: "Escape Rooms en Espa\xF1a",
      subtitle: "Reserva las mejores experiencias de escape",
      ctaText: "Ver Salas",
      ctaLink: "/es/search"
    },
    description: "Full-width banner with title, subtitle and CTA"
  },
  {
    name: "Hero Search Bar",
    slug: "hero-search-bar",
    component: React18.lazy(() => Promise.resolve().then(() => (init_HeroSearchBar(), HeroSearchBar_exports)).then((m) => ({ default: m.HeroSearchBar }))),
    defaultProps: {},
    description: "Search form with location and query inputs"
  },
  {
    name: "Game Grid",
    slug: "game-grid",
    component: React18.lazy(() => Promise.resolve().then(() => (init_GameGrid(), GameGrid_exports)).then((m) => ({ default: m.GameGrid }))),
    defaultProps: {
      columns: 3
    },
    description: "Grid layout for game cards"
  },
  {
    name: "Game Card",
    slug: "game-card",
    component: React18.lazy(() => Promise.resolve().then(() => (init_GameCard(), GameCard_exports)).then((m) => ({ default: m.GameCard }))),
    defaultProps: {},
    description: "Individual game/room card"
  },
  {
    name: "Section Container",
    slug: "section-container",
    component: React18.lazy(() => Promise.resolve().then(() => (init_SectionContainer(), SectionContainer_exports)).then((m) => ({ default: m.SectionContainer }))),
    defaultProps: {
      background: "white"
    },
    description: "Wrapper section with background options"
  },
  {
    name: "Container",
    slug: "container",
    component: React18.lazy(() => Promise.resolve().then(() => (init_Container(), Container_exports)).then((m) => ({ default: m.Container }))),
    defaultProps: {},
    description: "Max-width content container"
  },
  {
    name: "Section Title",
    slug: "section-title",
    component: React18.lazy(() => Promise.resolve().then(() => (init_SectionTitle(), SectionTitle_exports)).then((m) => ({ default: m.SectionTitle }))),
    defaultProps: {
      title: "T\xEDtulo de secci\xF3n",
      subtitle: ""
    },
    description: "Section header with title and optional subtitle"
  },
  {
    name: "Advanced Filters",
    slug: "advanced-filters",
    component: React18.lazy(() => Promise.resolve().then(() => (init_AdvancedFilters(), AdvancedFilters_exports)).then((m) => ({ default: m.AdvancedFilters }))),
    defaultProps: {},
    description: "Expandable filters for search"
  },
  {
    name: "Auth Status",
    slug: "auth-status",
    component: React18.lazy(() => Promise.resolve().then(() => (init_AuthStatus(), AuthStatus_exports)).then((m) => ({ default: m.AuthStatus }))),
    defaultProps: {},
    description: "Login/logout status display"
  },
  {
    name: "Booking Widget",
    slug: "booking-widget",
    component: React18.lazy(() => Promise.resolve().then(() => (init_BookingWidget(), BookingWidget_exports)).then((m) => ({ default: m.BookingWidget }))),
    defaultProps: {},
    description: "Date/time/players selection for booking"
  },
  {
    name: "Chat Widget",
    slug: "chat-widget",
    component: React18.lazy(() => Promise.resolve().then(() => (init_ChatWidget(), ChatWidget_exports)).then((m) => ({ default: m.ChatWidget }))),
    defaultProps: {},
    description: "Floating chat support widget"
  },
  {
    name: "Map Search",
    slug: "map-search",
    component: React18.lazy(() => Promise.resolve().then(() => (init_MapSearch(), MapSearch_exports)).then((m) => ({ default: m.MapSearch }))),
    defaultProps: {},
    description: "Interactive map with room markers"
  },
  {
    name: "User Dashboard",
    slug: "user-dashboard",
    component: React18.lazy(() => Promise.resolve().then(() => (init_UserDashboard(), UserDashboard_exports)).then((m) => ({ default: m.UserDashboard }))),
    defaultProps: {},
    description: "User profile and bookings overview"
  }
];
function getComponentBySlug(slug) {
  return registry.find((c) => c.slug === slug);
}
function getAllComponents() {
  return registry;
}
function getComponentSlugs() {
  return registry.map((c) => c.slug);
}

// src/index.ts
init_cn();
export {
  AdvancedFilters,
  AuthStatus,
  Badge,
  BookingWidget,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChatWidget,
  Container,
  GameCard,
  GameGrid,
  HeroBanner,
  HeroSearchBar,
  Input,
  MapSearch,
  SectionContainer,
  SectionTitle,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  UserDashboard,
  badgeVariants,
  buttonVariants,
  cn,
  getAllComponents,
  getComponentBySlug,
  getComponentSlugs,
  registry
};
//# sourceMappingURL=index.mjs.map