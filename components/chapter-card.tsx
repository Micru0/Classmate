"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import { CitationPills } from "@/components/citation-pills"
import type { Chapter } from "@/lib/mock-data"
import { mockCitations } from "@/lib/mock-data"
import { BookOpen, Eye, Lock } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface ChapterCardProps {
  chapter: Chapter
  onClick: () => void
  showCitations?: boolean
  locked?: boolean
}

export function ChapterCard({ chapter, onClick, showCitations = false, locked = false }: ChapterCardProps) {
  const { language } = useLanguage()

  const title = language === "ar" ? chapter.titleAr : chapter.title
  const chapterCitations = showCitations
    ? mockCitations.filter((citation) => citation.chapterId === chapter.id)
    : []

  return (
    <Card
      className={`transition-all duration-300 bg-white/90 backdrop-blur-sm border-2 ${
        locked
          ? "opacity-75 border-gray-200"
          : "cursor-pointer hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] border-[#06D6A0]/20 hover:border-[#06D6A0]/40"
      }`}
      onClick={() => !locked && onClick()}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-10 h-10 bg-[#06D6A0] rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {chapter.index}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-3">
              <BookOpen className="w-4 h-4 text-[#06D6A0] mt-1 flex-shrink-0" />
              <h3 className="text-lg font-bold text-[#06D6A0] leading-tight">{title}</h3>
              <div className="ml-auto">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="inline-flex items-center justify-center w-7 h-7 rounded-full border bg-white/70">
                        {locked ? (
                          <Lock className="w-4 h-4 text-gray-600" />
                        ) : (
                          <Eye className="w-4 h-4 text-[#06D6A0]" />
                        )}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      {locked
                        ? language === "ar"
                          ? "مقفل — اشترِ لفتح"
                          : "Locked — purchase to unlock"
                        : language === "ar"
                          ? "يمكنك فتح هذا الفصل"
                          : "Available to view"}
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </div>
        </div>

        {chapter.imageUrl && (
          <div className="mb-4">
            <img
              src={chapter.imageUrl}
              alt={title}
              loading="lazy"
              decoding="async"
              className="w-full h-40 object-cover rounded-lg border"
            />
          </div>
        )}

        {showCitations && chapterCitations.length > 0 && (
          <div className="mb-4">
            <CitationPills citations={chapterCitations} />
          </div>
        )}

        <div className="pt-3 border-t border-gray-200">
          <p className="text-xs text-muted-foreground text-center">
            {locked
              ? ""
              : language === "ar"
                ? "اضغط لاستكشاف هذا الفصل"
                : "Tap to explore this chapter"}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
