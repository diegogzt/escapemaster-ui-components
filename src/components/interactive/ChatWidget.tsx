import * as React from "react"
import { MessageCircle, X, Send, Minimize2 } from "lucide-react"
import { cn } from "../../lib/cn"
import { Button } from "../ui/Button"

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
}

interface ChatWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  lang?: string
  roomName?: string
  roomId?: string
}

export const ChatWidget = React.forwardRef<HTMLDivElement, ChatWidgetProps>(
  ({ className, lang = "es", roomName, roomId, ...props }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false)
    const [isMinimized, setIsMinimized] = React.useState(false)
    const [message, setMessage] = React.useState("")
    const [messages, setMessages] = React.useState<Message[]>([
      {
        id: "1",
        text: lang === "es"
          ? "¡Hola! ¿Tienes alguna pregunta sobre esta sala?"
          : "Hi! Do you have any questions about this room?",
        isUser: false,
        timestamp: new Date()
      }
    ])

    const messagesEndRef = React.useRef<HTMLDivElement>(null)

    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    React.useEffect(() => {
      scrollToBottom()
    }, [messages])

    const handleSend = () => {
      if (!message.trim()) return

      const newMessage: Message = {
        id: Date.now().toString(),
        text: message,
        isUser: true,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, newMessage])
      setMessage("")

      setTimeout(() => {
        const response: Message = {
          id: (Date.now() + 1).toString(),
          text: lang === "es"
            ? "Gracias por tu mensaje. Un miembro de nuestro equipo te responderá pronto."
            : "Thanks for your message. A team member will reply soon.",
          isUser: false,
          timestamp: new Date()
        }
        setMessages(prev => [...prev, response])
      }, 1000)
    }

    if (!isOpen) {
      return (
        <div ref={ref} className={cn("fixed bottom-6 right-6 z-50", className)} {...props}>
          <Button
            variant="default"
            size="icon"
            className="w-14 h-14 rounded-full shadow-lg bg-tropical-primary hover:bg-tropical-primary/90"
            onClick={() => setIsOpen(true)}
          >
            <MessageCircle className="w-6 h-6 text-white" />
          </Button>
        </div>
      )
    }

    return (
      <div
        ref={ref}
        className={cn(
          "fixed bottom-6 right-6 z-50 bg-white rounded-2xl shadow-2xl border border-tropical-primary/10 overflow-hidden",
          isMinimized ? "w-16 h-16" : "w-80 sm:w-96 h-[500px] flex flex-col",
          className
        )}
        {...props}
      >
        <div className="bg-tropical-primary p-4 flex items-center justify-between">
          {isMinimized ? (
            <button
              onClick={() => setIsMinimized(false)}
              className="w-full h-full flex items-center justify-center"
            >
              <MessageCircle className="w-6 h-6 text-white" />
            </button>
          ) : (
            <>
              <div>
                <h4 className="text-white font-bold">
                  {roomName || (lang === "es" ? "Chat de ayuda" : "Support Chat")}
                </h4>
                <p className="text-white/70 text-xs">
                  {lang === "es" ? "Respuesta en minutos" : "Reply in minutes"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMinimized(true)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <Minimize2 className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
            </>
          )}
        </div>

        {!isMinimized && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex",
                    msg.isUser ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[80%] px-4 py-2 rounded-2xl text-sm",
                      msg.isUser
                        ? "bg-tropical-primary text-white rounded-br-md"
                        : "bg-tropical-card text-tropical-text rounded-bl-md"
                    )}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-tropical-primary/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder={lang === "es" ? "Escribe un mensaje..." : "Type a message..."}
                  className="flex-1 px-4 py-2 rounded-xl bg-tropical-card text-tropical-text text-sm outline-none focus:ring-2 focus:ring-tropical-primary/30"
                />
                <Button variant="default" size="icon" onClick={handleSend}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    )
  }
)
ChatWidget.displayName = "ChatWidget"

export type { ChatWidgetProps }