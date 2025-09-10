"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { LanguageProvider } from "@/contexts/language-context"
import { LangToggle } from "@/components/lang-toggle"
import { SubjectChips } from "@/components/subject-chips"
import { ChapterCard } from "@/components/chapter-card"
import { LLMPanel } from "@/components/llm-panel"
import { mockSubjects, mockChapters, mockTextbooks, type Subject, type Chapter } from "@/lib/mock-data"
import { useLanguage } from "@/contexts/language-context"
import { getTranslation } from "@/lib/i18n"
import { ArrowLeft, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"

function ChaptersPageContent() {
  const router = useRouter()
  const { language } = useLanguage()
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null)
  const [showLLMPanel, setShowLLMPanel] = useState(false)
  const [showCitations, setShowCitations] = useState(false)

  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem("isLoggedIn")
    if (!isLoggedIn) {
      router.push("/")
    }
  }, [router])

  const handleSubjectSelect = (subject: Subject) => {
    setSelectedSubject(subject)
    setSelectedChapter(null)
    setShowLLMPanel(false)
  }

  const handleChapterClick = (chapter: Chapter) => {
    setSelectedChapter(chapter)
    setShowLLMPanel(true)
  }

  const handleBackClick = () => {
    if (selectedSubject && !showLLMPanel) {
      setSelectedSubject(null)
    } else {
      router.push("/home")
    }
  }

  // Get chapters for selected subject
  const getChaptersForSubject = (subjectId: string) => {
    const subjectTextbooks = mockTextbooks.filter((tb) => tb.subjectId === subjectId)
    const textbookIds = subjectTextbooks.map((tb) => tb.id)
    return mockChapters.filter((chapter) => textbookIds.includes(chapter.textbookId))
  }

  const chapters = selectedSubject ? getChaptersForSubject(selectedSubject.id) : []

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 p-3 pb-safe">
      <div className="absolute top-3 right-3">
        <LangToggle />
      </div>

      <div className="absolute top-3 left-3">
        <Button
          onClick={handleBackClick}
          variant="outline"
          size="sm"
          className="h-9 px-3 bg-white/80 backdrop-blur-sm border-2 hover:bg-white transition-all duration-200"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          {getTranslation("back", language)}
        </Button>
      </div>

      <div className="max-w-md mx-auto pt-14">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-[#06D6A0] mb-1">{getTranslation("chapters", language)}</h1>
          <p className="text-sm text-muted-foreground">
            {selectedSubject
              ? language === "ar"
                ? `فصول ${selectedSubject.nameAr}`
                : `${selectedSubject.name} Chapters`
              : language === "ar"
                ? "اختر مادة لاستكشاف الفصول"
                : "Choose a subject to explore chapters"}
          </p>
        </div>

        {/* Subject Selection */}
        {!selectedSubject && (
          <div className="mb-6">
            <SubjectChips subjects={mockSubjects} onSelect={handleSubjectSelect} />
          </div>
        )}

        {/* Chapters List */}
        {selectedSubject && (
          <div className="space-y-4">
            {/* Subject Header with Citations Toggle */}
            <div className="flex items-center justify-between bg-white/80 backdrop-blur-sm rounded-xl p-3 border-2 border-[#06D6A0]/20">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                  style={{ backgroundColor: selectedSubject.color, color: "white" }}
                >
                  {selectedSubject.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#06D6A0]">
                    {language === "ar" ? selectedSubject.nameAr : selectedSubject.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {chapters.length} {language === "ar" ? "فصل" : "chapters"}
                  </p>
                </div>
              </div>

              <Button
                onClick={() => setShowCitations(!showCitations)}
                variant="outline"
                size="sm"
                className={`w-9 h-9 p-0 transition-all duration-200 ${
                  showCitations ? "bg-[#06D6A0] text-white border-[#06D6A0]" : "border-[#06D6A0] text-[#06D6A0]"
                }`}
              >
                {showCitations ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
            </div>

            {/* Chapters */}
            <div className="space-y-3">
              {chapters.map((chapter) => (
                <ChapterCard
                  key={chapter.id}
                  chapter={chapter}
                  onClick={() => handleChapterClick(chapter)}
                  showCitations={showCitations}
                />
              ))}
            </div>

            {chapters.length === 0 && (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">
                  {language === "ar" ? "لا توجد فصول متاحة لهذه المادة" : "No chapters available for this subject"}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* LLM Panel */}
      {showLLMPanel && selectedChapter && (
        <LLMPanel
          isOpen={showLLMPanel}
          onClose={() => setShowLLMPanel(false)}
          context={{
            type: "chapter",
            data: selectedChapter,
          }}
        />
      )}
    </div>
  )
}

export default function ChaptersPage() {
  return (
    <LanguageProvider>
      <ChaptersPageContent />
    </LanguageProvider>
  )
}
