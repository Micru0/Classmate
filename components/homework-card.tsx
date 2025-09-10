"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import { VideoPlayer } from "@/components/video-player"
import type { Homework } from "@/lib/mock-data"
import { Calendar, FileText, StickyNote } from "lucide-react"

interface HomeworkCardProps {
  homework: Homework
  onClick: () => void
}

export function HomeworkCard({ homework, onClick }: HomeworkCardProps) {
  const { language } = useLanguage()

  const formatDueDate = (dateISO: string) => {
    const date = new Date(dateISO)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) {
      return language === "ar" ? "اليوم" : "Today"
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return language === "ar" ? "غداً" : "Tomorrow"
    } else {
      return date.toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")
    }
  }

  const title = language === "ar" ? homework.titleAr : homework.title
  const notes = language === "ar" ? homework.notesAr : homework.notes

  return (
    <Card
      className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] bg-white/90 backdrop-blur-sm border-2 border-[#FFB703]/20 hover:border-[#FFB703]/40"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-bold text-[#FFB703] leading-tight flex-1">{title}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground ml-4">
            <Calendar className="w-4 h-4" />
            <span className="font-medium">{formatDueDate(homework.dueDateISO)}</span>
          </div>
        </div>

        {homework.videoUrl && homework.videoTitle && homework.videoTitleAr && (
          <div className="mb-4">
            <VideoPlayer
              videoUrl={homework.videoUrl}
              title={homework.videoTitle}
              titleAr={homework.videoTitleAr}
              className="w-full"
            />
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#FFB703]" />
            <span className="text-sm font-medium">{homework.pages}</span>
          </div>

          {notes && (
            <div className="flex items-start gap-3">
              <StickyNote className="w-5 h-5 text-[#FFB703] mt-0.5" />
              <span className="text-sm text-muted-foreground leading-relaxed">{notes}</span>
            </div>
          )}
        </div>

        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-muted-foreground text-center">
            {language === "ar" ? "اضغط للحصول على المساعدة" : "Tap for help with this assignment"}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
