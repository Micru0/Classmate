"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import type { LucideIcon } from "lucide-react"

interface GiantOptionButtonProps {
  icon: LucideIcon
  label: string
  labelAr: string
  color: string
  onClick: () => void
}

export function GiantOptionButton({ icon: Icon, label, labelAr, color, onClick }: GiantOptionButtonProps) {
  const { language } = useLanguage()
  const displayLabel = language === "ar" ? labelAr : label

  return (
    <Button
      onClick={onClick}
      className="h-24 w-full text-button font-bold shadow-lg border-0 transition-all duration-300 animate-float hover:animate-bounce-gentle active:scale-98"
      style={{
        backgroundColor: color,
        color: "white",
      }}
      size="lg"
    >
      <div className="flex items-center justify-center gap-4">
        <Icon className="w-8 h-8" />
        <span className="text-2xl">{displayLabel}</span>
      </div>
    </Button>
  )
}
