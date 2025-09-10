"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { Language } from "@/lib/i18n"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")
  const isRTL = language === "ar"

  useEffect(() => {
    // Initialize from localStorage if available
    try {
      const stored = localStorage.getItem("cm_language") as Language | null
      if (stored === "en" || stored === "ar") {
        // Avoid extra re-render if same
        if (stored !== language) {
          // eslint-disable-next-line react-hooks/exhaustive-deps
          setLanguage(stored)
        }
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    // Update document direction and lang attribute
    document.documentElement.dir = isRTL ? "rtl" : "ltr"
    document.documentElement.lang = language
    try {
      localStorage.setItem("cm_language", language)
    } catch {}
  }, [language, isRTL])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isRTL }}>
      <div className={isRTL ? "font-arabic" : "font-sans"}>{children}</div>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
