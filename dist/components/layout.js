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

// src/components/layout/index.ts
var layout_exports = {};
__export(layout_exports, {
  Container: () => Container,
  SectionContainer: () => SectionContainer,
  SectionTitle: () => SectionTitle
});
module.exports = __toCommonJS(layout_exports);

// src/components/layout/SectionTitle.tsx
var React = __toESM(require("react"));

// src/lib/cn.ts
var import_clsx = require("clsx");
var import_tailwind_merge = require("tailwind-merge");
function cn(...inputs) {
  return (0, import_tailwind_merge.twMerge)((0, import_clsx.clsx)(inputs));
}

// src/components/layout/SectionTitle.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var SectionTitle = React.forwardRef(
  ({ className, title, subtitle, align = "center", ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl sm:text-4xl lg:text-5xl font-black text-tropical-primary tracking-tight", children: title }),
          subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-3 text-lg sm:text-xl text-tropical-text/70 max-w-2xl mx-auto", children: subtitle })
        ]
      }
    );
  }
);
SectionTitle.displayName = "SectionTitle";

// src/components/layout/SectionContainer.tsx
var React2 = __toESM(require("react"));
var import_jsx_runtime2 = require("react/jsx-runtime");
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
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
var React3 = __toESM(require("react"));
var import_jsx_runtime3 = require("react/jsx-runtime");
var sizeClasses = {
  sm: "max-w-3xl",
  default: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full"
};
var Container = React3.forwardRef(
  ({ className, size = "default", ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Container,
  SectionContainer,
  SectionTitle
});
//# sourceMappingURL=layout.js.map