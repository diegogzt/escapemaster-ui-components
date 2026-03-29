import * as React from "react"
import { User, LogIn, LogOut, Heart, Settings } from "lucide-react"
import { cn } from "../../lib/cn"
import { Button } from "../ui/Button"

interface AuthStatusProps extends React.HTMLAttributes<HTMLDivElement> {
  lang?: string
  user?: {
    name?: string
    email?: string
    avatar?: string
  } | null
  onLogin?: () => void
  onLogout?: () => void
}

export const AuthStatus = React.forwardRef<HTMLDivElement, AuthStatusProps>(
  ({ className, lang = "es", user = null, onLogin, onLogout, ...props }, ref) => {
    if (user) {
      return (
        <div ref={ref} className={cn("flex items-center gap-3", className)} {...props}>
          <a
            href={`/${lang}/dashboard`}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-tropical-primary/10 transition-colors"
          >
            <Heart className="w-4 h-4 text-tropical-primary" />
            <span className="text-sm font-medium text-tropical-text hidden sm:inline">
              {lang === "es" ? "Mis favoritos" : "Favorites"}
            </span>
          </a>
          <a
            href={`/${lang}/dashboard`}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-tropical-primary/10 transition-colors"
          >
            <Settings className="w-4 h-4 text-tropical-primary" />
          </a>
          <div className="flex items-center gap-2 pl-3 border-l border-tropical-primary/20">
            <div className="w-8 h-8 rounded-full bg-tropical-primary flex items-center justify-center">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name || ""} className="w-full h-full rounded-full object-cover" />
              ) : (
                <User className="w-4 h-4 text-white" />
              )}
            </div>
            <span className="text-sm font-medium text-tropical-text hidden sm:inline">
              {user.name || user.email}
            </span>
          </div>
          <Button variant="ghost" size="sm" onClick={onLogout} className="text-tropical-text/60">
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      )
    }

    return (
      <div ref={ref} className={cn("flex items-center gap-2", className)} {...props}>
        <Button variant="ghost" onClick={onLogin} className="text-tropical-text">
          <LogIn className="w-4 h-4 mr-2" />
          {lang === "es" ? "Iniciar sesión" : "Login"}
        </Button>
        <Button variant="default" onClick={onLogin}>
          {lang === "es" ? "Registrarse" : "Sign up"}
        </Button>
      </div>
    )
  }
)
AuthStatus.displayName = "AuthStatus"

export type { AuthStatusProps }