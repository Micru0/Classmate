"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { LanguageProvider } from "@/contexts/language-context"
import { LangToggle } from "@/components/lang-toggle"
import { SubjectChips } from "@/components/subject-chips"
import { ChapterCard } from "@/components/chapter-card"
import { QuestionCard } from "@/components/question-card"
import { LLMPanel } from "@/components/llm-panel"
import { ProgressRing } from "@/components/progress-ring"
import { Confetti } from "@/components/confetti"
import {
  mockSubjects,
  mockChapters,
  mockTextbooks,
  mockPracticeItems,
  type Subject,
  type Chapter,
} from "@/lib/mock-data"
import { useLanguage } from "@/contexts/language-context"
import { getTranslation } from "@/lib/i18n"
import { ArrowLeft, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEntitlements } from "@/contexts/entitlements-context"
import { EntitlementLock } from "@/components/entitlement-lock"

function PracticePageContent() {
  const router = useRouter()
  const { language } = useLanguage()
  const { isTextbookOwned, isChapterAccessible } = useEntitlements()
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState<Record<string, boolean>>({})
  const [showLLMPanel, setShowLLMPanel] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [hasShownConfetti, setHasShownConfetti] = useState(false)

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
    setCurrentQuestionIndex(0)
    setAnswers({})
    setShowResults({})
    setShowLLMPanel(false)
  }

  const handleChapterSelect = (chapter: Chapter) => {
    setSelectedChapter(chapter)
    setCurrentQuestionIndex(0)
    setAnswers({})
    setShowResults({})
  }

  const handleBackClick = () => {
    if (selectedChapter) {
      setSelectedChapter(null)
    } else if (selectedSubject) {
      setSelectedSubject(null)
    } else {
      router.push("/home")
    }
  }

  const handleAnswerSelect = (questionId: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }))
    setShowResults((prev) => ({ ...prev, [questionId]: true }))

    // Check if answer is correct
    const question = mockPracticeItems.find((q) => q.id === questionId)
    if (question && answer === question.answer && !hasShownConfetti) {
      setShowConfetti(true)
      setHasShownConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }
  }

  const handleAskTutor = () => {
    setShowLLMPanel(true)
  }

  // Get chapters for selected subject
  const getChaptersForSubject = (subjectId: string) => {
    const subjectTextbooks = mockTextbooks.filter((tb) => tb.subjectId === subjectId)
    const textbookIds = subjectTextbooks.map((tb) => tb.id)
    return mockChapters.filter((chapter) => textbookIds.includes(chapter.textbookId))
  }

  // Get practice questions for selected chapter
  const getPracticeQuestionsForChapter = (chapterId: string) => {
    return mockPracticeItems.filter((item) => item.chapterId === chapterId)
  }

  const chapters = selectedSubject ? getChaptersForSubject(selectedSubject.id) : []
  const practiceQuestions = selectedChapter ? getPracticeQuestionsForChapter(selectedChapter.id) : []
  const currentQuestion = practiceQuestions[currentQuestionIndex]

  // Calculate progress
  const answeredQuestions = Object.keys(answers).length
  const totalQuestions = practiceQuestions.length
  const progress = totalQuestions > 0 ? (answeredQuestions / totalQuestions) * 100 : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-red-50 p-3 pb-safe">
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
          <h1 className="text-2xl font-bold text-[#FF6F91] mb-1">{getTranslation("practice", language)}</h1>
          <p className="text-sm text-muted-foreground">
            {selectedChapter
              ? language === "ar"
                ? `تدرب على ${selectedChapter.titleAr}`
                : `Practice ${selectedChapter.title}`
              : selectedSubject
                ? language === "ar"
                  ? "اختر فصلاً للتدرب عليه"
                  : "Choose a chapter to practice"
                : language === "ar"
                  ? "اختر مادة للبدء في التدريب"
                  : "Choose a subject to start practicing"}
          </p>
        </div>

        {/* Subject Selection */}
        {!selectedSubject && (
          <div className="mb-6">
            <SubjectChips subjects={mockSubjects} onSelect={handleSubjectSelect} />
          </div>
        )}

        {/* Chapter Selection */}
        {selectedSubject && !selectedChapter && (
          <div className="space-y-4">
            <div className="flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-xl p-3 border-2 border-[#FF6F91]/20">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                  style={{ backgroundColor: selectedSubject.color, color: "white" }}
                >
                  {selectedSubject.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#FF6F91]">
                    {language === "ar" ? selectedSubject.nameAr : selectedSubject.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {language === "ar" ? "اختر فصلاً للتدرب" : "Choose a chapter to practice"}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {chapters.map((chapter) => {
                const locked = !isChapterAccessible(chapter)
                const card = (
                  <ChapterCard
                    key={chapter.id}
                    chapter={chapter}
                    onClick={() => handleChapterSelect(chapter)}
                    locked={locked}
                  />
                )
                return locked ? (
                  <EntitlementLock
                    key={chapter.id}
                    textbookId={chapter.textbookId}
                    productTitle={chapter.title}
                    productTitleAr={chapter.titleAr}
                    previewImageUrl={chapter.imageUrl}
                  >
                    {card}
                  </EntitlementLock>
                ) : (
                  card
                )
              })}
            </div>
          </div>
        )}

        {/* Practice Session */}
        {selectedChapter && practiceQuestions.length > 0 && (
          <div className="space-y-4">
            {/* Session Header with Progress */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border-2 border-[#FF6F91]/20">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-base font-bold text-[#FF6F91]">
                    {language === "ar" ? selectedChapter.titleAr : selectedChapter.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {answeredQuestions} / {totalQuestions} {language === "ar" ? "أسئلة مكتملة" : "questions completed"}
                  </p>
                </div>
                <ProgressRing progress={progress} size={50} />
              </div>

              <Button
                onClick={handleAskTutor}
                className="w-full h-10 bg-[#FF6F91] hover:bg-[#E55A82] text-white font-semibold text-sm"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                {getTranslation("askTutor", language)}
              </Button>
            </div>

            {/* Current Question */}
            {currentQuestion && (
              <QuestionCard
                question={currentQuestion}
                selectedAnswer={answers[currentQuestion.id]}
                showResult={showResults[currentQuestion.id]}
                onAnswerSelect={(answer) => handleAnswerSelect(currentQuestion.id, answer)}
              />
            )}

            {/* Navigation */}
            {practiceQuestions.length > 1 && (
              <div className="flex justify-between gap-3">
                <Button
                  onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                  disabled={currentQuestionIndex === 0}
                  variant="outline"
                  size="sm"
                  className="border-[#FF6F91] text-[#FF6F91] hover:bg-[#FF6F91] hover:text-white"
                >
                  {language === "ar" ? "السابق" : "Previous"}
                </Button>
                <Button
                  onClick={() =>
                    setCurrentQuestionIndex(Math.min(practiceQuestions.length - 1, currentQuestionIndex + 1))
                  }
                  disabled={currentQuestionIndex === practiceQuestions.length - 1}
                  variant="outline"
                  size="sm"
                  className="border-[#FF6F91] text-[#FF6F91] hover:bg-[#FF6F91] hover:text-white"
                >
                  {language === "ar" ? "التالي" : "Next"}
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Empty State */}
        {selectedChapter && practiceQuestions.length === 0 && (
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground">
              {language === "ar"
                ? "لا توجد أسئلة تدريبية لهذا الفصل"
                : "No practice questions available for this chapter"}
            </p>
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

      {/* Confetti */}
      {showConfetti && <Confetti />}
    </div>
  )
}

export default function PracticePage() {
  return (
    <LanguageProvider>
      <PracticePageContent />
    </LanguageProvider>
  )
}
