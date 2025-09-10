"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import { getTranslation } from "@/lib/i18n"
import { Send, X, Volume2, User, Bot } from "lucide-react"
import type { Homework, Chapter, PracticeItem } from "@/lib/mock-data"

interface LLMPanelProps {
  isOpen: boolean
  onClose: () => void
  context: {
    type: "homework" | "chapter" | "practice"
    data: Homework | Chapter | PracticeItem
  }
  scope?:
    | { type: "citation"; citation: { pageStart: number; pageEnd: number; snippet: string; snippetAr: string } }
    | undefined
}

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
  citations?: Array<{ chapter: string; pages: string }>
}

export function LLMPanel({ isOpen, onClose, context, scope }: LLMPanelProps) {
  const { language } = useLanguage()
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Add initial context message
      const contextMessage = getContextMessage()
      if (contextMessage) {
        setMessages([contextMessage])
      }
    }
  }, [isOpen, context])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const getContextMessage = (): Message | null => {
    if (context.type === "homework") {
      const homework = context.data as Homework
      const title = language === "ar" ? homework.titleAr : homework.title
      return {
        id: "context",
        type: "ai",
        content:
          language === "ar"
            ? `مرحباً! أنا هنا لمساعدتك في واجب "${title}". ما الذي تريد أن تعرفه؟`
            : `Hi! I'm here to help you with your "${title}" homework. What would you like to know?`,
        timestamp: new Date(),
      }
    } else if (context.type === "chapter") {
      const chapter = context.data as Chapter
      const title = language === "ar" ? chapter.titleAr : chapter.title
      const scopeText = (() => {
        if (scope && scope.type === "citation") {
          const s = scope.citation
          return language === "ar"
            ? ` التركيز على الصفحات ${s.pageStart}-${s.pageEnd}: ${s.snippetAr}`
            : ` focusing on pages ${s.pageStart}-${s.pageEnd}: ${s.snippet}`
        }
        return ""
      })()
      return {
        id: "context",
        type: "ai",
        content:
          language === "ar"
            ? `مرحباً! أنا هنا لمساعدتك في فهم "${title}".${scopeText ? scopeText : ""} اسألني أي سؤال ضمن هذا الجزء.`
            : `Hi! I'm here to help you understand "${title}".${scopeText ? scopeText : ""} Ask me anything within this part.`,
        timestamp: new Date(),
      }
    }
    return null
  }

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    // Simulate AI response constrained to scope
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: (() => {
          const baseAr =
            "هذا مثال على إجابة الذكي الاصطناعي ضمن الجزء المحدد. في التطبيق الحقيقي، سيتم استخدام سياق الفصل والصفحات المحددة فقط."
          const baseEn =
            "This is a sample AI response constrained to the selected part. In production, only the chapter and selected pages would be used as context."
          if (scope && scope.type === "citation") {
            const s = scope.citation
            return language === "ar"
              ? `${baseAr} (ص ${s.pageStart}-${s.pageEnd}).`
              : `${baseEn} (pp. ${s.pageStart}-${s.pageEnd}).`
          }
          return language === "ar"
            ? "هذا مثال على إجابة الذكي الاصطناعي."
            : "This is a sample AI response."
        })(),
        timestamp: new Date(),
        citations:
          scope && scope.type === "citation"
            ? [
                {
                  chapter: language === "ar" ? "الصفحات" : "Pages",
                  pages:
                    language === "ar"
                      ? `${scope.citation.pageStart}-${scope.citation.pageEnd}`
                      : `${scope.citation.pageStart}-${scope.citation.pageEnd}`,
                },
              ]
            : undefined,
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const handleSpeak = (content: string) => {
    // Placeholder for TTS functionality
    alert(`TTS would speak: "${content}"`)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end z-50">
      <Card className="w-full max-h-[80vh] rounded-t-3xl rounded-b-none border-0 shadow-2xl bg-white">
        <CardContent className="p-0 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-[#6C5CE7] to-[#06D6A0] text-white rounded-t-3xl">
            <h3 className="text-lg font-semibold">{language === "ar" ? "اسأل المعلم" : "Ask the Tutor"}</h3>
            <Button onClick={onClose} variant="ghost" size="sm" className="text-white hover:bg-white/20">
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-96">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex gap-3 max-w-[80%] ${message.type === "user" ? "flex-row-reverse" : ""}`}>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.type === "user" ? "bg-[#6C5CE7] text-white" : "bg-[#06D6A0] text-white"
                    }`}
                  >
                    {message.type === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  <div
                    className={`rounded-2xl p-3 ${
                      message.type === "user" ? "bg-[#6C5CE7] text-white" : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    <p className="text-body leading-relaxed">{message.content}</p>

                    {message.type === "ai" && (
                      <div className="mt-3 flex items-center gap-2">
                        <Button
                          onClick={() => handleSpeak(message.content)}
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs hover:bg-white/20"
                        >
                          <Volume2 className="w-3 h-3 mr-1" />
                          {getTranslation("speakAnswer", language)}
                        </Button>
                      </div>
                    )}

                    {message.citations && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {message.citations.map((citation, index) => (
                          <span key={index} className="inline-block px-2 py-1 text-xs bg-white/20 rounded-full">
                            {citation.chapter} • {citation.pages}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[#06D6A0] text-white flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-gray-100 rounded-2xl p-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t bg-gray-50">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={getTranslation("askQuestion", language)}
                className="flex-1 h-12 text-lg"
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                disabled={isLoading}
              />
              <Button
                onClick={handleSend}
                disabled={!inputValue.trim() || isLoading}
                className="h-12 px-6 bg-[#6C5CE7] hover:bg-[#5B4BD6]"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
