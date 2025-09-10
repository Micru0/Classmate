"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { Globe } from "lucide-react"

export function LangToggle() {
  const { language, setLanguage } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en")
  }

  return (
    <Button
      onClick={toggleLanguage}
      variant="outline"
      size="sm"
      className="h-10 px-3 bg-white/80 backdrop-blur-sm border-2 hover:bg-white transition-all duration-200"
    >
      <Globe className="w-4 h-4 mr-2" />
      <span className="font-semibold">{language === "en" ? "العربية" : "English"}</span>
    </Button>
  )
}
