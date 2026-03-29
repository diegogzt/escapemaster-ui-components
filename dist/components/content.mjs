// src/components/content/GameCard.tsx
import React from "react";
import { MapPin, Users, Timer, Star, Heart } from "lucide-react";

// src/lib/cn.ts
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// src/components/content/GameCard.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var GameCard = ({ game, lang = "es", className }) => {
  const [liked, setLiked] = React.useState(false);
  return /* @__PURE__ */ jsxs("a", { href: `/${lang}/game/${game.id}`, className: cn("group block", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 mb-3", children: [
      game.images && game.images.length > 0 ? /* @__PURE__ */ jsx(
        "img",
        {
          src: game.images[0],
          alt: game.name,
          className: "w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300",
          loading: "lazy"
        }
      ) : /* @__PURE__ */ jsx("div", { className: "w-full h-full flex items-center justify-center bg-gray-100", children: /* @__PURE__ */ jsxs("svg", { className: "w-10 h-10 text-gray-300", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [
        /* @__PURE__ */ jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
        /* @__PURE__ */ jsx("circle", { cx: "8.5", cy: "8.5", r: "1.5" }),
        /* @__PURE__ */ jsx("path", { d: "m21 15-5-5L5 21" })
      ] }) }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: (e) => {
            e.preventDefault();
            e.stopPropagation();
            setLiked(!liked);
          },
          className: "absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white hover:scale-110 transition-all shadow-sm z-10",
          "aria-label": "Favorito",
          children: /* @__PURE__ */ jsx(Heart, { className: `w-4 h-4 ${liked ? "fill-red-500 text-red-500" : "text-gray-600"}` })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/50 backdrop-blur-sm hidden sm:block", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-white text-xs font-medium", children: [
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(Timer, { className: "w-3.5 h-3.5" }),
          game.duration > 0 ? `${game.duration} min` : "\u2014"
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(Users, { className: "w-3.5 h-3.5" }),
          game.players_min === 0 && game.players_max === 0 ? "?" : `${game.players_min}-${game.players_max}`
        ] }),
        game.themes?.slice(0, 2).map((t, i) => {
          const label = typeof t === "string" ? t : t?.theme?.name || t?.name || "";
          return label ? /* @__PURE__ */ jsx("span", { className: "bg-white/20 px-2 py-0.5 rounded-full capitalize", children: label }, i) : null;
        })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-2", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-semibold text-[15px] text-tropical-text leading-snug line-clamp-1", children: game.name }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1 shrink-0 mt-0.5", children: [
          /* @__PURE__ */ jsx(Star, { className: "w-3.5 h-3.5 fill-current text-tropical-primary" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-tropical-text", children: game.rating ? game.rating.toFixed(1) : "4.9" }),
          game.reviews_count ? /* @__PURE__ */ jsxs("span", { className: "text-xs text-tropical-text/40", children: [
            "(",
            game.reviews_count,
            ")"
          ] }) : null
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "text-sm text-tropical-text/60 flex items-center gap-1", children: [
        /* @__PURE__ */ jsx(MapPin, { className: "w-3.5 h-3.5" }),
        game.city
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "text-sm text-tropical-text/60 sm:hidden", children: [
        game.duration > 0 ? `${game.duration} min` : "",
        " \xB7 ",
        game.players_min,
        "-",
        game.players_max,
        " jug."
      ] }),
      game.price_min > 0 && /* @__PURE__ */ jsxs("p", { className: "text-sm text-tropical-text pt-1", children: [
        /* @__PURE__ */ jsxs("span", { className: "font-semibold", children: [
          game.price_min,
          "\u20AC"
        ] }),
        /* @__PURE__ */ jsx("span", { className: "text-tropical-text/60 font-normal", children: game.pricing_model === "per_session" ? " / sesi\xF3n" : " / persona" })
      ] })
    ] })
  ] });
};

// src/components/content/GameGrid.tsx
import * as React2 from "react";
import { jsx as jsx2 } from "react/jsx-runtime";
var gridClasses = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
};
var GameGrid = React2.forwardRef(
  ({ className, columns = 3, ...props }, ref) => {
    return /* @__PURE__ */ jsx2(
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

// src/components/content/HeroBanner.tsx
import * as React4 from "react";

// src/components/ui/Button.tsx
import * as React3 from "react";
import { cva } from "class-variance-authority";
import { jsx as jsx3 } from "react/jsx-runtime";
var buttonVariants = cva(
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
var Button = React3.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return /* @__PURE__ */ jsx3(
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
import { jsx as jsx4, jsxs as jsxs2 } from "react/jsx-runtime";
var HeroBanner = React4.forwardRef(
  ({ className, title, subtitle, imageUrl, ctaText, ctaLink, ...props }, ref) => {
    return /* @__PURE__ */ jsxs2(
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
          /* @__PURE__ */ jsx4("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" }),
          /* @__PURE__ */ jsxs2("div", { className: "relative z-10 p-8 sm:p-12 lg:p-16 flex flex-col items-center justify-center text-center min-h-[400px]", children: [
            /* @__PURE__ */ jsx4("h1", { className: "text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 max-w-4xl", children: title }),
            subtitle && /* @__PURE__ */ jsx4("p", { className: "text-xl text-white/80 mb-8 max-w-2xl", children: subtitle }),
            ctaText && ctaLink && /* @__PURE__ */ jsx4(Button, { size: "lg", variant: "tropical", asChild: true, children: /* @__PURE__ */ jsx4("a", { href: ctaLink, children: ctaText }) })
          ] })
        ]
      }
    );
  }
);
HeroBanner.displayName = "HeroBanner";

// src/components/content/HeroSearchBar.tsx
import * as React5 from "react";
import { Search, MapPin as MapPin2 } from "lucide-react";
import { jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
var HeroSearchBar = React5.forwardRef(
  ({ className, lang = "es", onSearch, onLocationChange, ...props }, ref) => {
    const [query, setQuery] = React5.useState("");
    const [location, setLocation] = React5.useState("");
    const handleSearch = (e) => {
      e.preventDefault();
      onSearch?.(query);
    };
    return /* @__PURE__ */ jsx5(
      "div",
      {
        ref,
        className: cn(
          "bg-white rounded-2xl shadow-xl p-3 sm:p-4",
          className
        ),
        ...props,
        children: /* @__PURE__ */ jsxs3("form", { onSubmit: handleSearch, className: "flex flex-col sm:flex-row gap-2 sm:gap-0", children: [
          /* @__PURE__ */ jsxs3("div", { className: "flex-1 flex items-center gap-2 px-3 py-2 sm:border-r border-tropical-primary/10", children: [
            /* @__PURE__ */ jsx5(Search, { className: "w-5 h-5 text-tropical-primary shrink-0" }),
            /* @__PURE__ */ jsx5(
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
          /* @__PURE__ */ jsxs3("div", { className: "flex-1 flex items-center gap-2 px-3 py-2 sm:border-r border-tropical-primary/10", children: [
            /* @__PURE__ */ jsx5(MapPin2, { className: "w-5 h-5 text-tropical-primary shrink-0" }),
            /* @__PURE__ */ jsx5(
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
          /* @__PURE__ */ jsx5(Button, { type: "submit", variant: "cta", className: "h-11 px-6", children: lang === "es" ? "Buscar" : "Search" })
        ] })
      }
    );
  }
);
HeroSearchBar.displayName = "HeroSearchBar";
export {
  GameCard,
  GameGrid,
  HeroBanner,
  HeroSearchBar
};
//# sourceMappingURL=content.mjs.map