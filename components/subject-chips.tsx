"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import type { Subject } from "@/lib/mock-data"

interface SubjectChipsProps {
  subjects: Subject[]
  onSelect: (subject: Subject) => void
  selectedSubject?: Subject | null
}

export function SubjectChips({ subjects, onSelect, selectedSubject }: SubjectChipsProps) {
  const { language } = useLanguage()

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 max-w-md mx-auto">
      {subjects.map((subject) => {
        const isSelected = selectedSubject?.id === subject.id
        const name = language === "ar" ? subject.nameAr : subject.name

        return (
          <Button
            key={subject.id}
            onClick={() => onSelect(subject)}
            className={`h-16 px-4 rounded-2xl transition-all duration-300 border-2 text-base font-semibold whitespace-nowrap overflow-hidden text-ellipsis ${
              isSelected
                ? "text-white border-transparent shadow-lg scale-105"
                : "bg-white/80 backdrop-blur-sm border-gray-200 text-gray-700 hover:border-gray-300 hover:scale-105 active:scale-95"
            }`}
            style={
              isSelected
                ? {
                    backgroundColor: subject.color,
                  }
                : {}
            }
          >
            <div className="flex items-center gap-2 w-full justify-center">
              <span className="text-2xl shrink-0">{subject.icon}</span>
              <span className="truncate">{name}</span>
            </div>
          </Button>
        )
      })}
    </div>
  )
}
