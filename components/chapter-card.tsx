"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import { CitationPills } from "@/components/citation-pills"
import { VideoPlayer } from "@/components/video-player"
import type { Chapter } from "@/lib/mock-data"
import { mockCitations } from "@/lib/mock-data"
import { BookOpen } from "lucide-react"

interface ChapterCardProps {
  chapter: Chapter
  onClick: () => void
  showCitations?: boolean
}

export function ChapterCard({ chapter, onClick, showCitations = false }: ChapterCardProps) {
  const { language } = useLanguage()

  const title = language === "ar" ? chapter.titleAr : chapter.title
  const chapterCitations = mockCitations.filter((citation) => citation.chapterId === chapter.id)

  return (
    <Card
      className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] bg-white/90 backdrop-blur-sm border-2 border-[#06D6A0]/20 hover:border-[#06D6A0]/40"
      onClick={onClick}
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
            </div>
          </div>
        </div>

        {chapter.videoUrl && chapter.videoTitle && chapter.videoTitleAr && (
          <div className="mb-4">
            <VideoPlayer
              videoUrl={chapter.videoUrl}
              title={chapter.videoTitle}
              titleAr={chapter.videoTitleAr}
              className="w-full"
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
            {language === "ar" ? "اضغط لاستكشاف هذا الفصل" : "Tap to explore this chapter"}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
