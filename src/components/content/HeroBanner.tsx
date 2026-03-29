import * as React from "react"
import { cn } from "../../lib/cn"
import { Button } from "../ui/Button"

interface HeroBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  subtitle?: string
  imageUrl?: string
  ctaText?: string
  ctaLink?: string
}

export const HeroBanner = React.forwardRef<HTMLDivElement, HeroBannerProps>(
  ({ className, title, subtitle, imageUrl, ctaText, ctaLink, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden rounded-2xl bg-gradient-to-br from-tropical-primary to-tropical-secondary",
          className
        )}
        style={imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: "cover", backgroundPosition: "center" } : {}}
        {...props}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="relative z-10 p-8 sm:p-12 lg:p-16 flex flex-col items-center justify-center text-center min-h-[400px]">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 max-w-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl text-white/80 mb-8 max-w-2xl">
              {subtitle}
            </p>
          )}
          {ctaText && ctaLink && (
            <Button size="lg" variant="tropical" asChild>
              <a href={ctaLink}>{ctaText}</a>
            </Button>
          )}
        </div>
      </div>
    )
  }
)
HeroBanner.displayName = "HeroBanner"

export type { HeroBannerProps }