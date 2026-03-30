// src/components/interactive/AdvancedFilters.tsx
import * as React4 from "react";
import { SlidersHorizontal, X } from "lucide-react";

// src/lib/cn.ts
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// src/components/ui/Button.tsx
import * as React from "react";
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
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
var Button = React.forwardRef(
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

// src/components/ui/Badge.tsx
import { cva as cva2 } from "class-variance-authority";
import { jsx as jsx2 } from "react/jsx-runtime";
var badgeVariants = cva2(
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
function Badge({ className, variant, ...props }) {
  return /* @__PURE__ */ jsx2("div", { className: cn(badgeVariants({ variant }), className), ...props });
}

// src/hooks/useCMSAware.ts
import * as React3 from "react";

// src/context/CMSContext.tsx
import * as React2 from "react";
import { jsx as jsx3 } from "react/jsx-runtime";
var CMSContext = React2.createContext(null);

// src/hooks/useCMSAware.ts
function useCMSAware(options) {
  const context = React3.useContext(CMSContext);
  const [isLoading, setIsLoading] = React3.useState(false);
  const [error, setError] = React3.useState(null);
  const [data, setData] = React3.useState(options?.defaultData || null);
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
  const autoFetch = React3.useCallback(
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

// src/components/interactive/AdvancedFilters.tsx
import { jsx as jsx4, jsxs } from "react/jsx-runtime";
var CMS_THEMES = [
  { label: "Terror", value: "terror" },
  { label: "Aventura", value: "aventura" },
  { label: "Misterio", value: "misterio" },
  { label: "Sci-Fi", value: "sci-fi" },
  { label: "Comedia", value: "comedia" },
  { label: "Hist\xF3rico", value: "historico" },
  { label: "Infantil", value: "infantil" }
];
var AdvancedFilters = React4.forwardRef(
  ({ className, lang = "es", onApply, ...props }, ref) => {
    const [isOpen, setIsOpen] = React4.useState(false);
    const [filters, setFilters] = React4.useState({
      city: "",
      theme: [],
      difficulty: [],
      priceRange: [0, 200],
      duration: null
    });
    const { isCMSMode } = useCMSAware();
    const themes = isCMSMode ? CMS_THEMES : [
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
    return /* @__PURE__ */ jsxs("div", { ref, className: cn("w-full", className), ...props, children: [
      /* @__PURE__ */ jsxs(
        Button,
        {
          variant: "outline",
          onClick: () => setIsOpen(!isOpen),
          className: "flex items-center gap-2",
          children: [
            /* @__PURE__ */ jsx4(SlidersHorizontal, { className: "w-4 h-4" }),
            lang === "es" ? "Filtros" : "Filters",
            (filters.theme.length > 0 || filters.difficulty.length > 0) && /* @__PURE__ */ jsx4(Badge, { variant: "tropical", className: "ml-1", children: filters.theme.length + filters.difficulty.length })
          ]
        }
      ),
      isOpen && /* @__PURE__ */ jsxs("div", { className: "mt-4 p-4 bg-white rounded-xl shadow-lg border border-tropical-primary/10", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsx4("h3", { className: "font-semibold text-tropical-text", children: lang === "es" ? "Filtros avanzados" : "Advanced filters" }),
          /* @__PURE__ */ jsx4("button", { onClick: () => setIsOpen(false), className: "p-1 hover:bg-tropical-primary/10 rounded", children: /* @__PURE__ */ jsx4(X, { className: "w-4 h-4" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx4("label", { className: "block text-sm font-medium text-tropical-text mb-2", children: lang === "es" ? "Tem\xE1tica" : "Theme" }),
            /* @__PURE__ */ jsx4("div", { className: "flex flex-wrap gap-2", children: themes.map((theme) => /* @__PURE__ */ jsx4(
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
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx4("label", { className: "block text-sm font-medium text-tropical-text mb-2", children: lang === "es" ? "Dificultad" : "Difficulty" }),
            /* @__PURE__ */ jsx4("div", { className: "flex flex-wrap gap-2", children: difficulties.map((diff) => /* @__PURE__ */ jsx4(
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
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx4("label", { className: "block text-sm font-medium text-tropical-text mb-2", children: lang === "es" ? "Ciudad" : "City" }),
            /* @__PURE__ */ jsx4(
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
          /* @__PURE__ */ jsxs("div", { className: "flex gap-2 pt-2", children: [
            /* @__PURE__ */ jsx4(Button, { variant: "ghost", onClick: handleReset, className: "flex-1", children: lang === "es" ? "Resetear" : "Reset" }),
            /* @__PURE__ */ jsx4(Button, { variant: "default", onClick: handleApply, className: "flex-1", children: lang === "es" ? "Aplicar" : "Apply" })
          ] })
        ] })
      ] })
    ] });
  }
);
AdvancedFilters.displayName = "AdvancedFilters";

// src/components/interactive/AuthStatus.tsx
import * as React5 from "react";
import { User, LogIn, LogOut, Heart, Settings } from "lucide-react";
import { jsx as jsx5, jsxs as jsxs2 } from "react/jsx-runtime";
var AuthStatus = React5.forwardRef(
  ({ className, lang = "es", user = null, onLogin, onLogout, ...props }, ref) => {
    if (user) {
      return /* @__PURE__ */ jsxs2("div", { ref, className: cn("flex items-center gap-3", className), ...props, children: [
        /* @__PURE__ */ jsxs2(
          "a",
          {
            href: `/${lang}/dashboard`,
            className: "flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-tropical-primary/10 transition-colors",
            children: [
              /* @__PURE__ */ jsx5(Heart, { className: "w-4 h-4 text-tropical-primary" }),
              /* @__PURE__ */ jsx5("span", { className: "text-sm font-medium text-tropical-text hidden sm:inline", children: lang === "es" ? "Mis favoritos" : "Favorites" })
            ]
          }
        ),
        /* @__PURE__ */ jsx5(
          "a",
          {
            href: `/${lang}/dashboard`,
            className: "flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-tropical-primary/10 transition-colors",
            children: /* @__PURE__ */ jsx5(Settings, { className: "w-4 h-4 text-tropical-primary" })
          }
        ),
        /* @__PURE__ */ jsxs2("div", { className: "flex items-center gap-2 pl-3 border-l border-tropical-primary/20", children: [
          /* @__PURE__ */ jsx5("div", { className: "w-8 h-8 rounded-full bg-tropical-primary flex items-center justify-center", children: user.avatar ? /* @__PURE__ */ jsx5("img", { src: user.avatar, alt: user.name || "", className: "w-full h-full rounded-full object-cover" }) : /* @__PURE__ */ jsx5(User, { className: "w-4 h-4 text-white" }) }),
          /* @__PURE__ */ jsx5("span", { className: "text-sm font-medium text-tropical-text hidden sm:inline", children: user.name || user.email })
        ] }),
        /* @__PURE__ */ jsx5(Button, { variant: "ghost", size: "sm", onClick: onLogout, className: "text-tropical-text/60", children: /* @__PURE__ */ jsx5(LogOut, { className: "w-4 h-4" }) })
      ] });
    }
    return /* @__PURE__ */ jsxs2("div", { ref, className: cn("flex items-center gap-2", className), ...props, children: [
      /* @__PURE__ */ jsxs2(Button, { variant: "ghost", onClick: onLogin, className: "text-tropical-text", children: [
        /* @__PURE__ */ jsx5(LogIn, { className: "w-4 h-4 mr-2" }),
        lang === "es" ? "Iniciar sesi\xF3n" : "Login"
      ] }),
      /* @__PURE__ */ jsx5(Button, { variant: "default", onClick: onLogin, children: lang === "es" ? "Registrarse" : "Sign up" })
    ] });
  }
);
AuthStatus.displayName = "AuthStatus";

// src/components/interactive/BookingWidget.tsx
import * as React6 from "react";
import { Calendar, Clock, Users, CreditCard } from "lucide-react";
import { jsx as jsx6, jsxs as jsxs3 } from "react/jsx-runtime";
var BookingWidget = React6.forwardRef(
  ({ className, lang = "es", room, onBook, ...props }, ref) => {
    const [selectedDate, setSelectedDate] = React6.useState("");
    const [selectedTime, setSelectedTime] = React6.useState("");
    const [players, setPlayers] = React6.useState(room?.minPlayers || 2);
    const [step, setStep] = React6.useState(1);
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
    return /* @__PURE__ */ jsxs3(
      "div",
      {
        ref,
        className: cn("bg-white rounded-2xl shadow-lg p-5 border border-tropical-primary/10", className),
        ...props,
        children: [
          /* @__PURE__ */ jsxs3("div", { className: "flex items-baseline justify-between mb-4", children: [
            /* @__PURE__ */ jsx6("h3", { className: "text-lg font-bold text-tropical-text", children: lang === "es" ? "Reservar" : "Book" }),
            room && /* @__PURE__ */ jsxs3("p", { className: "text-2xl font-bold text-tropical-primary", children: [
              room.price,
              "\u20AC",
              /* @__PURE__ */ jsx6("span", { className: "text-sm font-normal text-tropical-text/60", children: lang === "es" ? " / persona" : " / person" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs3("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs3("div", { children: [
              /* @__PURE__ */ jsxs3("label", { className: "flex items-center gap-2 text-sm font-medium text-tropical-text mb-2", children: [
                /* @__PURE__ */ jsx6(Calendar, { className: "w-4 h-4 text-tropical-primary" }),
                lang === "es" ? "Fecha" : "Date"
              ] }),
              /* @__PURE__ */ jsx6("div", { className: "flex gap-2 overflow-x-auto pb-2", children: dates.map((date) => /* @__PURE__ */ jsx6(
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
            selectedDate && /* @__PURE__ */ jsxs3("div", { children: [
              /* @__PURE__ */ jsxs3("label", { className: "flex items-center gap-2 text-sm font-medium text-tropical-text mb-2", children: [
                /* @__PURE__ */ jsx6(Clock, { className: "w-4 h-4 text-tropical-primary" }),
                lang === "es" ? "Hora" : "Time"
              ] }),
              /* @__PURE__ */ jsx6("div", { className: "grid grid-cols-4 gap-2", children: times.map((slot) => /* @__PURE__ */ jsx6(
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
            selectedTime && /* @__PURE__ */ jsxs3("div", { children: [
              /* @__PURE__ */ jsxs3("label", { className: "flex items-center gap-2 text-sm font-medium text-tropical-text mb-2", children: [
                /* @__PURE__ */ jsx6(Users, { className: "w-4 h-4 text-tropical-primary" }),
                lang === "es" ? "Jugadores" : "Players"
              ] }),
              /* @__PURE__ */ jsxs3("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsx6(
                  "button",
                  {
                    onClick: () => setPlayers((p) => Math.max(room?.minPlayers || 1, p - 1)),
                    className: "w-10 h-10 rounded-lg bg-tropical-card text-tropical-text font-bold hover:bg-tropical-primary/20 transition-colors",
                    children: "-"
                  }
                ),
                /* @__PURE__ */ jsx6("span", { className: "text-xl font-bold text-tropical-text w-12 text-center", children: players }),
                /* @__PURE__ */ jsx6(
                  "button",
                  {
                    onClick: () => setPlayers((p) => Math.min(room?.maxPlayers || 10, p + 1)),
                    className: "w-10 h-10 rounded-lg bg-tropical-card text-tropical-text font-bold hover:bg-tropical-primary/20 transition-colors",
                    children: "+"
                  }
                )
              ] })
            ] }),
            selectedDate && selectedTime && room && /* @__PURE__ */ jsxs3("div", { className: "pt-4 border-t border-tropical-primary/10", children: [
              /* @__PURE__ */ jsxs3("div", { className: "flex justify-between text-sm mb-4", children: [
                /* @__PURE__ */ jsxs3("span", { className: "text-tropical-text/60", children: [
                  room.price,
                  "\u20AC \xD7 ",
                  players,
                  " ",
                  lang === "es" ? "personas" : "players"
                ] }),
                /* @__PURE__ */ jsxs3("span", { className: "font-bold text-tropical-text", children: [
                  room.price * players,
                  "\u20AC"
                ] })
              ] }),
              /* @__PURE__ */ jsxs3(Button, { variant: "cta", className: "w-full", onClick: handleBook, children: [
                /* @__PURE__ */ jsx6(CreditCard, { className: "w-4 h-4 mr-2" }),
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

// src/components/interactive/ChatWidget.tsx
import * as React7 from "react";
import { MessageCircle, X as X2, Send, Minimize2 } from "lucide-react";
import { Fragment, jsx as jsx7, jsxs as jsxs4 } from "react/jsx-runtime";
var ChatWidget = React7.forwardRef(
  ({ className, lang = "es", roomName, roomId, ...props }, ref) => {
    const [isOpen, setIsOpen] = React7.useState(false);
    const [isMinimized, setIsMinimized] = React7.useState(false);
    const [message, setMessage] = React7.useState("");
    const [messages, setMessages] = React7.useState([
      {
        id: "1",
        text: lang === "es" ? "\xA1Hola! \xBFTienes alguna pregunta sobre esta sala?" : "Hi! Do you have any questions about this room?",
        isUser: false,
        timestamp: /* @__PURE__ */ new Date()
      }
    ]);
    const messagesEndRef = React7.useRef(null);
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    React7.useEffect(() => {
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
      return /* @__PURE__ */ jsx7("div", { ref, className: cn("fixed bottom-6 right-6 z-50", className), ...props, children: /* @__PURE__ */ jsx7(
        Button,
        {
          variant: "default",
          size: "icon",
          className: "w-14 h-14 rounded-full shadow-lg bg-tropical-primary hover:bg-tropical-primary/90",
          onClick: () => setIsOpen(true),
          children: /* @__PURE__ */ jsx7(MessageCircle, { className: "w-6 h-6 text-white" })
        }
      ) });
    }
    return /* @__PURE__ */ jsxs4(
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
          /* @__PURE__ */ jsx7("div", { className: "bg-tropical-primary p-4 flex items-center justify-between", children: isMinimized ? /* @__PURE__ */ jsx7(
            "button",
            {
              onClick: () => setIsMinimized(false),
              className: "w-full h-full flex items-center justify-center",
              children: /* @__PURE__ */ jsx7(MessageCircle, { className: "w-6 h-6 text-white" })
            }
          ) : /* @__PURE__ */ jsxs4(Fragment, { children: [
            /* @__PURE__ */ jsxs4("div", { children: [
              /* @__PURE__ */ jsx7("h4", { className: "text-white font-bold", children: roomName || (lang === "es" ? "Chat de ayuda" : "Support Chat") }),
              /* @__PURE__ */ jsx7("p", { className: "text-white/70 text-xs", children: lang === "es" ? "Respuesta en minutos" : "Reply in minutes" })
            ] }),
            /* @__PURE__ */ jsxs4("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx7(
                "button",
                {
                  onClick: () => setIsMinimized(true),
                  className: "p-2 hover:bg-white/20 rounded-lg transition-colors",
                  children: /* @__PURE__ */ jsx7(Minimize2, { className: "w-4 h-4 text-white" })
                }
              ),
              /* @__PURE__ */ jsx7(
                "button",
                {
                  onClick: () => setIsOpen(false),
                  className: "p-2 hover:bg-white/20 rounded-lg transition-colors",
                  children: /* @__PURE__ */ jsx7(X2, { className: "w-4 h-4 text-white" })
                }
              )
            ] })
          ] }) }),
          !isMinimized && /* @__PURE__ */ jsxs4(Fragment, { children: [
            /* @__PURE__ */ jsxs4("div", { className: "flex-1 overflow-y-auto p-4 space-y-4", children: [
              messages.map((msg) => /* @__PURE__ */ jsx7(
                "div",
                {
                  className: cn(
                    "flex",
                    msg.isUser ? "justify-end" : "justify-start"
                  ),
                  children: /* @__PURE__ */ jsx7(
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
              /* @__PURE__ */ jsx7("div", { ref: messagesEndRef })
            ] }),
            /* @__PURE__ */ jsx7("div", { className: "p-4 border-t border-tropical-primary/10", children: /* @__PURE__ */ jsxs4("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsx7(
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
              /* @__PURE__ */ jsx7(Button, { variant: "default", size: "icon", onClick: handleSend, children: /* @__PURE__ */ jsx7(Send, { className: "w-4 h-4" }) })
            ] }) })
          ] })
        ]
      }
    );
  }
);
ChatWidget.displayName = "ChatWidget";

// src/components/interactive/MapSearch.tsx
import * as React8 from "react";
import { MapPin, Navigation, ZoomIn, ZoomOut } from "lucide-react";
import { jsx as jsx8, jsxs as jsxs5 } from "react/jsx-runtime";
var CMS_MAP_MARKERS = [
  { id: "cms-map-1", name: "Escape Room Madrid Centro", lat: 40.4168, lng: -3.7038, city: "Madrid", price: 25, rating: 4.8 },
  { id: "cms-map-2", name: "Adventure Escape Barcelona", lat: 41.3851, lng: 2.1734, city: "Barcelona", price: 22, rating: 4.6 },
  { id: "cms-map-3", name: "Mystery Rooms Valencia", lat: 39.4699, lng: -0.3763, city: "Valencia", price: 28, rating: 4.9 },
  { id: "cms-map-4", name: "Escape Challenge Sevilla", lat: 37.3891, lng: -5.9845, city: "Sevilla", price: 24, rating: 4.7 },
  { id: "cms-map-5", name: "Quest Master Bilbao", lat: 43.263, lng: -2.935, city: "Bilbao", price: 26, rating: 4.5 }
];
var MapSearch = React8.forwardRef(
  ({ className, lang = "es", markers = [], center = [40.4168, -3.7038], zoom = 12, onMarkerClick, ...props }, ref) => {
    const mapRef = React8.useRef(null);
    const [mapZoom, setMapZoom] = React8.useState(zoom);
    const [selectedMarker, setSelectedMarker] = React8.useState(null);
    const { isCMSMode } = useCMSAware();
    const displayMarkers = markers.length > 0 ? markers : isCMSMode ? CMS_MAP_MARKERS : [
      { id: "1", name: "Escape Room Madrid Centro", lat: 40.4168, lng: -3.7038, city: "Madrid", price: 25, rating: 4.8 },
      { id: "2", name: "Adventure Escape", lat: 40.4298, lng: -3.6898, city: "Madrid", price: 22, rating: 4.6 },
      { id: "3", name: "Mystery Rooms", lat: 40.4088, lng: -3.7158, city: "Madrid", price: 28, rating: 4.9 }
    ];
    const handleZoomIn = () => setMapZoom((z) => Math.min(z + 2, 18));
    const handleZoomOut = () => setMapZoom((z) => Math.max(z - 2, 5));
    return /* @__PURE__ */ jsxs5(
      "div",
      {
        ref,
        className: cn("relative w-full h-full min-h-[400px] bg-tropical-card rounded-2xl overflow-hidden", className),
        ...props,
        children: [
          /* @__PURE__ */ jsxs5("div", { ref: mapRef, className: "absolute inset-0 bg-gradient-to-br from-tropical-secondary/20 to-tropical-primary/20", children: [
            /* @__PURE__ */ jsx8("div", { className: "absolute inset-0", style: {
              backgroundImage: `
              radial-gradient(circle at 30% 40%, rgba(77, 184, 168, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(0, 151, 178, 0.1) 0%, transparent 50%)
            `
            } }),
            displayMarkers.map((marker) => /* @__PURE__ */ jsx8(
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
                children: /* @__PURE__ */ jsx8(
                  "div",
                  {
                    className: cn(
                      "px-3 py-1.5 rounded-full shadow-lg text-sm font-bold whitespace-nowrap",
                      selectedMarker === marker.id ? "bg-tropical-primary text-white" : "bg-white text-tropical-text hover:bg-tropical-primary hover:text-white"
                    ),
                    children: /* @__PURE__ */ jsxs5("span", { className: "flex items-center gap-1", children: [
                      /* @__PURE__ */ jsx8(MapPin, { className: "w-3.5 h-3.5" }),
                      marker.price,
                      "\u20AC"
                    ] })
                  }
                )
              },
              marker.id
            )),
            /* @__PURE__ */ jsx8("div", { className: "absolute bottom-4 left-4 right-4 flex justify-center", children: /* @__PURE__ */ jsxs5("div", { className: "bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg flex items-center gap-3", children: [
              /* @__PURE__ */ jsx8(Navigation, { className: "w-4 h-4 text-tropical-primary" }),
              /* @__PURE__ */ jsx8("span", { className: "text-sm text-tropical-text font-medium", children: lang === "es" ? "Arrastra para mover el mapa" : "Drag to move the map" })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxs5("div", { className: "absolute top-4 right-4 flex flex-col gap-2", children: [
            /* @__PURE__ */ jsx8(Button, { variant: "default", size: "icon", onClick: handleZoomIn, className: "bg-white text-tropical-text hover:bg-tropical-primary hover:text-white", children: /* @__PURE__ */ jsx8(ZoomIn, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ jsx8(Button, { variant: "default", size: "icon", onClick: handleZoomOut, className: "bg-white text-tropical-text hover:bg-tropical-primary hover:text-white", children: /* @__PURE__ */ jsx8(ZoomOut, { className: "w-4 h-4" }) })
          ] }),
          selectedMarker && /* @__PURE__ */ jsx8("div", { className: "absolute bottom-20 left-4 right-4 bg-white rounded-xl shadow-lg p-4 animate-slide-up", children: /* @__PURE__ */ jsxs5("div", { className: "flex items-start justify-between", children: [
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx8("h4", { className: "font-bold text-tropical-text", children: displayMarkers.find((m) => m.id === selectedMarker)?.name }),
              /* @__PURE__ */ jsx8("p", { className: "text-sm text-tropical-text/60", children: displayMarkers.find((m) => m.id === selectedMarker)?.city })
            ] }),
            /* @__PURE__ */ jsxs5("div", { className: "text-right", children: [
              /* @__PURE__ */ jsxs5("p", { className: "text-lg font-bold text-tropical-primary", children: [
                displayMarkers.find((m) => m.id === selectedMarker)?.price,
                "\u20AC"
              ] }),
              /* @__PURE__ */ jsxs5("p", { className: "text-xs text-tropical-text/60", children: [
                displayMarkers.find((m) => m.id === selectedMarker)?.rating,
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

// src/components/interactive/UserDashboard.tsx
import * as React9 from "react";
import { Heart as Heart2, Calendar as Calendar2, ChevronRight, User as User2, Settings as Settings2, LogOut as LogOut2 } from "lucide-react";
import { jsx as jsx9, jsxs as jsxs6 } from "react/jsx-runtime";
var UserDashboard = React9.forwardRef(
  ({ className, lang = "es", user, bookings = [], favoritesCount = 0, onLogout, ...props }, ref) => {
    const [activeTab, setActiveTab] = React9.useState("bookings");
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
      { id: "favorites", label: lang === "es" ? "Favoritos" : "Favorites", icon: Heart2 },
      { id: "settings", label: lang === "es" ? "Ajustes" : "Settings", icon: Settings2 }
    ];
    return /* @__PURE__ */ jsxs6("div", { ref, className: cn("bg-white rounded-2xl shadow-lg overflow-hidden", className), ...props, children: [
      /* @__PURE__ */ jsx9("div", { className: "bg-gradient-to-r from-tropical-primary to-tropical-secondary p-6", children: /* @__PURE__ */ jsxs6("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsx9("div", { className: "w-16 h-16 rounded-full bg-white/20 flex items-center justify-center", children: user?.avatar ? /* @__PURE__ */ jsx9("img", { src: user.avatar, alt: user.name || "", className: "w-full h-full rounded-full object-cover" }) : /* @__PURE__ */ jsx9(User2, { className: "w-8 h-8 text-white" }) }),
        /* @__PURE__ */ jsxs6("div", { children: [
          /* @__PURE__ */ jsx9("h2", { className: "text-xl font-bold text-white", children: user?.name || (lang === "es" ? "Usuario" : "User") }),
          /* @__PURE__ */ jsx9("p", { className: "text-white/70 text-sm", children: user?.email || "email@example.com" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx9("div", { className: "flex border-b border-tropical-primary/10", children: tabs.map((tab) => /* @__PURE__ */ jsxs6(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: cn(
            "flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors",
            activeTab === tab.id ? "text-tropical-primary border-b-2 border-tropical-primary" : "text-tropical-text/60 hover:text-tropical-text"
          ),
          children: [
            /* @__PURE__ */ jsx9(tab.icon, { className: "w-4 h-4" }),
            tab.label,
            tab.id === "favorites" && favoritesCount > 0 && /* @__PURE__ */ jsx9(Badge, { variant: "tropical", className: "ml-1", children: favoritesCount })
          ]
        },
        tab.id
      )) }),
      /* @__PURE__ */ jsxs6("div", { className: "p-4", children: [
        activeTab === "bookings" && /* @__PURE__ */ jsxs6("div", { className: "space-y-3", children: [
          defaultBookings.map((booking) => /* @__PURE__ */ jsxs6(
            "div",
            {
              className: "flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors",
              children: [
                /* @__PURE__ */ jsxs6("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsx9("div", { className: cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    booking.status === "upcoming" ? "bg-tropical-primary/20" : booking.status === "completed" ? "bg-green-100" : "bg-red-100"
                  ), children: /* @__PURE__ */ jsx9(Calendar2, { className: cn(
                    "w-5 h-5",
                    booking.status === "upcoming" ? "text-tropical-primary" : booking.status === "completed" ? "text-green-600" : "text-red-600"
                  ) }) }),
                  /* @__PURE__ */ jsxs6("div", { children: [
                    /* @__PURE__ */ jsx9("p", { className: "font-medium text-tropical-text", children: booking.roomName }),
                    /* @__PURE__ */ jsxs6("p", { className: "text-xs text-tropical-text/60", children: [
                      booking.date,
                      " \u2022 ",
                      booking.time
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsx9(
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
          /* @__PURE__ */ jsxs6(Button, { variant: "ghost", className: "w-full justify-between", children: [
            lang === "es" ? "Ver todas las reservas" : "View all bookings",
            /* @__PURE__ */ jsx9(ChevronRight, { className: "w-4 h-4" })
          ] })
        ] }),
        activeTab === "favorites" && /* @__PURE__ */ jsxs6("div", { className: "text-center py-8", children: [
          /* @__PURE__ */ jsx9(Heart2, { className: "w-12 h-12 text-tropical-primary/40 mx-auto mb-3" }),
          /* @__PURE__ */ jsx9("p", { className: "text-tropical-text/60", children: favoritesCount > 0 ? lang === "es" ? `${favoritesCount} salas favoritas` : `${favoritesCount} favorite rooms` : lang === "es" ? "A\xFAn no tienes favoritos" : "No favorites yet" }),
          /* @__PURE__ */ jsx9(Button, { variant: "outline", className: "mt-4", children: lang === "es" ? "Explorar salas" : "Explore rooms" })
        ] }),
        activeTab === "settings" && /* @__PURE__ */ jsxs6("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxs6("button", { className: "w-full flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors", children: [
            /* @__PURE__ */ jsx9("span", { className: "text-tropical-text", children: lang === "es" ? "Editar perfil" : "Edit profile" }),
            /* @__PURE__ */ jsx9(ChevronRight, { className: "w-4 h-4 text-tropical-text/40" })
          ] }),
          /* @__PURE__ */ jsxs6("button", { className: "w-full flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors", children: [
            /* @__PURE__ */ jsx9("span", { className: "text-tropical-text", children: lang === "es" ? "Notificaciones" : "Notifications" }),
            /* @__PURE__ */ jsx9(ChevronRight, { className: "w-4 h-4 text-tropical-text/40" })
          ] }),
          /* @__PURE__ */ jsxs6("button", { className: "w-full flex items-center justify-between p-3 rounded-xl bg-tropical-card hover:bg-tropical-primary/10 transition-colors", children: [
            /* @__PURE__ */ jsx9("span", { className: "text-tropical-text", children: lang === "es" ? "M\xE9todos de pago" : "Payment methods" }),
            /* @__PURE__ */ jsx9(ChevronRight, { className: "w-4 h-4 text-tropical-text/40" })
          ] }),
          /* @__PURE__ */ jsx9("div", { className: "pt-4 border-t border-tropical-primary/10", children: /* @__PURE__ */ jsxs6(Button, { variant: "ghost", onClick: onLogout, className: "w-full text-red-500 hover:text-red-600 hover:bg-red-50", children: [
            /* @__PURE__ */ jsx9(LogOut2, { className: "w-4 h-4 mr-2" }),
            lang === "es" ? "Cerrar sesi\xF3n" : "Logout"
          ] }) })
        ] })
      ] })
    ] });
  }
);
UserDashboard.displayName = "UserDashboard";
export {
  AdvancedFilters,
  AuthStatus,
  BookingWidget,
  ChatWidget,
  MapSearch,
  UserDashboard
};
//# sourceMappingURL=interactive.mjs.map