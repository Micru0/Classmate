"use client"

import { useMemo, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { getTranslation } from "@/lib/i18n"
import { mockChapters, mockCitations, mockTextbooks, type Chapter, type Citation } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, BookOpenText, MessageSquare } from "lucide-react"
import { LLMPanel } from "@/components/llm-panel"

function ChapterDetailContent() {
  const router = useRouter()
  const params = useParams()
  const { language } = useLanguage()
  const [showLLM, setShowLLM] = useState(false)
  const [selectedCitation, setSelectedCitation] = useState<Citation | null>(null)

  const chapterId = Array.isArray(params?.id) ? params.id[0] : (params?.id as string)

  const chapter: Chapter | undefined = useMemo(
    () => mockChapters.find((c) => c.id === chapterId),
    [chapterId]
  )

  const textbook = useMemo(
    () => (chapter ? mockTextbooks.find((t) => t.id === chapter.textbookId) : undefined),
    [chapter]
  )

  const citations = useMemo(
    () => (chapter ? mockCitations.filter((c) => c.chapterId === chapter.id) : []),
    [chapter]
  )

  if (!chapter) {
    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <p className="text-sm text-muted-foreground">{language === "ar" ? "الفصل غير موجود" : "Chapter not found"}</p>
      </div>
    )
  }

  const title = language === "ar" ? chapter.titleAr : chapter.title
  const textbookTitle = textbook ? (language === "ar" ? textbook.titleAr : textbook.title) : ""

  const handleBack = () => router.push("/chapters")

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 p-3 pb-safe">
      <div className="max-w-md mx-auto pt-2">
        <div className="flex items-center justify-between">
          <Button
            onClick={handleBack}
            variant="outline"
            size="sm"
            className="h-9 px-3 bg-white/80 backdrop-blur-sm border-2 hover:bg-white transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            {getTranslation("back", language)}
          </Button>
        </div>

        <div className="mt-4">
          <h1 className="text-2xl font-bold text-[#06D6A0] text-pretty">{title}</h1>
          {textbookTitle && (
            <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
              <BookOpenText className="w-4 h-4" />
              {textbookTitle}
            </p>
          )}
        </div>

        {/* Chapter preview */}
        <Card className="mt-4 border-2 border-[#06D6A0]/20">
          <CardContent className="p-4 space-y-3">
            <p className="text-sm text-muted-foreground">
              {language === "ar"
                ? "هذا عرض تمهيدي للفصل. اختر مقطعاً (اقتباس) أدناه لقراءته، ثم يمكنك سؤال المعلم عن هذا الجزء فقط."
                : "This is a brief preview. Pick a citation below to read, then ask the tutor about that specific part only."}
            </p>

            {chapter.videoUrl && (
              <div className="rounded-lg overflow-hidden">
                {/* Keep placeholder UI; real <video> can be wired later */}
                <div className="aspect-video bg-black/10 flex items-center justify-center text-xs text-muted-foreground">
                  {language === "ar" ? "عرض فيديو توضيحي" : "Preview video placeholder"}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Citations list as chapter parts */}
        <div className="mt-4 space-y-2">
          {citations.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setSelectedCitation(c)
                setShowLLM(true)
              }}
              className={`w-full text-left bg-white/80 backdrop-blur-sm rounded-xl p-3 border-2 transition-all duration-200 ${
                selectedCitation?.id === c.id ? "border-[#06D6A0]" : "border-[#06D6A0]/20 hover:border-[#06D6A0]/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">
                    {language === "ar" ? `الصفحات ${c.pageStart}-${c.pageEnd}` : `Pages ${c.pageStart}-${c.pageEnd}`}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {language === "ar" ? c.snippetAr : c.snippet}
                  </p>
                </div>
                <MessageSquare className="w-4 h-4 text-[#06D6A0]" />
              </div>
            </button>
          ))}

          {citations.length === 0 && (
            <div className="text-center py-8">
              <p className="text-sm text-muted-foreground">
                {language === "ar" ? "لا توجد مقاطع لهذا الفصل حالياً" : "There are no parts for this chapter yet"}
              </p>
            </div>
          )}
        </div>
      </div>

      {showLLM && selectedCitation && (
        <LLMPanel
          isOpen={showLLM}
          onClose={() => setShowLLM(false)}
          context={{ type: "chapter", data: chapter }}
          // @ts-expect-error: extend props at call site; component will accept optional scope
          scope={{ type: "citation", citation: selectedCitation }}
        />
      )}
    </div>
  )
}

export default function ChapterDetailPage() {
  useLanguage() // ensure context is available from RootLayout provider
  return <ChapterDetailContent />
}


