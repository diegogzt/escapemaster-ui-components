// src/components/layout/SectionTitle.tsx
import * as React from "react";

// src/lib/cn.ts
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// src/components/layout/SectionTitle.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var SectionTitle = React.forwardRef(
  ({ className, title, subtitle, align = "center", ...props }, ref) => {
    return /* @__PURE__ */ jsxs(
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
          /* @__PURE__ */ jsx("h2", { className: "text-3xl sm:text-4xl lg:text-5xl font-black text-tropical-primary tracking-tight", children: title }),
          subtitle && /* @__PURE__ */ jsx("p", { className: "mt-3 text-lg sm:text-xl text-tropical-text/70 max-w-2xl mx-auto", children: subtitle })
        ]
      }
    );
  }
);
SectionTitle.displayName = "SectionTitle";

// src/components/layout/SectionContainer.tsx
import * as React2 from "react";
import { jsx as jsx2 } from "react/jsx-runtime";
var bgClasses = {
  "white": "bg-white",
  "tropical-bg": "bg-tropical-bg",
  "tropical-card": "bg-tropical-card",
  "tropical-primary": "bg-tropical-primary",
  "tropical-secondary": "bg-tropical-secondary"
};
var paddingClasses = {
  "none": "",
  "sm": "py-6 sm:py-8",
  "default": "py-10 sm:py-12 lg:py-16",
  "lg": "py-12 sm:py-16 lg:py-20",
  "xl": "py-16 sm:py-20 lg:py-24"
};
var SectionContainer = React2.forwardRef(
  ({ className, background = "white", padding = "default", ...props }, ref) => {
    return /* @__PURE__ */ jsx2(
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

// src/components/layout/Container.tsx
import * as React3 from "react";
import { jsx as jsx3 } from "react/jsx-runtime";
var sizeClasses = {
  sm: "max-w-3xl",
  default: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full"
};
var Container = React3.forwardRef(
  ({ className, size = "default", ...props }, ref) => {
    return /* @__PURE__ */ jsx3(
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
export {
  Container,
  SectionContainer,
  SectionTitle
};
//# sourceMappingURL=layout.mjs.map