"use client"

import { useMemo, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { getTranslation } from "@/lib/i18n"
import { mockChapters, mockCitations, mockTextbooks, type Chapter, type Citation } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, BookOpenText, MessageSquare, Play } from "lucide-react"
import { LLMPanel } from "@/components/llm-panel"
import { useEntitlements } from "@/contexts/entitlements-context"
import { EntitlementLock } from "@/components/entitlement-lock"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { useChapterScope } from "@/hooks/use-chapter-scope"

function ChapterDetailContent() {
  const router = useRouter()
  const params = useParams()
  const { language } = useLanguage()
  const [showLLM, setShowLLM] = useState(false)
  const [selectedCitation, setSelectedCitation] = useState<Citation | null>(null)
  const { isTextbookOwned, isChapterAccessible } = useEntitlements()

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

  const { topChunks } = useChapterScope(chapterId)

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

        {/* Chapter Image */}
        {chapter.imageUrl && (
          <Card className="mt-4 border-2 border-[#06D6A0]/20">
            <CardContent className="p-0">
              <AspectRatio ratio={16 / 9}>
                <img src={chapter.imageUrl} alt={title} className="w-full h-full object-cover rounded-lg" />
              </AspectRatio>
            </CardContent>
          </Card>
        )}

        {/* Tutorials & Videos */}
        <Card className="mt-4 border-2 border-[#06D6A0]/20">
          <CardContent className="p-4 space-y-3">
            <p className="text-sm font-semibold flex items-center gap-2">
              <BookOpenText className="w-4 h-4" />
              {language === "ar" ? "الدروس ومقاطع الفيديو" : "Tutorials & Videos"}
            </p>
            {chapter.videoUrl ? (
              <AspectRatio ratio={16 / 9}>
                <div className="w-full h-full bg-black/10 rounded-lg flex items-center justify-center relative">
                  <Button className="absolute inset-0 m-auto h-12 w-12 rounded-full p-0 bg-[var(--brand)] hover:bg-[var(--color-brand-dark)]">
                    <Play className="w-5 h-5 text-white" />
                  </Button>
                </div>
              </AspectRatio>
            ) : (
              <div className="text-xs text-muted-foreground">
                {language === "ar" ? "لا يوجد فيديو لهذا الفصل" : "No video for this chapter"}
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

      {/* AI Tutor Panel or Lock */}
      {chapter && (
        isChapterAccessible(chapter) ? (
          showLLM && selectedCitation && (
            <LLMPanel
              isOpen={showLLM}
              onClose={() => setShowLLM(false)}
              context={{ type: "chapter", data: chapter }}
              // @ts-expect-error optional scope
              scope={{ type: "citation", citation: selectedCitation }}
            />
          )
        ) : (
          <div className="fixed inset-x-0 bottom-4 px-4">
            <EntitlementLock
              textbookId={chapter.textbookId}
              productTitle={title}
              productTitleAr={title}
            >
              <div className="h-20" />
            </EntitlementLock>
          </div>
        )
      )}
    </div>
  )
}

export default function ChapterDetailPage() {
  useLanguage() // ensure context is available from RootLayout provider
  return <ChapterDetailContent />
}


