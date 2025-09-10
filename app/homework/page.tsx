"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { LangToggle } from "@/components/lang-toggle"
import { HomeworkCard } from "@/components/homework-card"
import { LLMPanel } from "@/components/llm-panel"
import { mockHomework, type Homework } from "@/lib/mock-data"
import { useLanguage } from "@/contexts/language-context"
import { getTranslation } from "@/lib/i18n"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

function HomeworkPageContent() {
  const router = useRouter()
  const { language } = useLanguage()
  const [selectedHomework, setSelectedHomework] = useState<Homework | null>(null)
  const [showLLMPanel, setShowLLMPanel] = useState(false)

  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem("isLoggedIn")
    if (!isLoggedIn) {
      router.push("/")
    }
  }, [router])

  const handleHomeworkClick = (homework: Homework) => {
    setSelectedHomework(homework)
    setShowLLMPanel(true)
  }

  const handleBackClick = () => {
    router.push("/home")
  }

  // Filter homework for today (for demo, we'll show all homework)
  const todayHomework = mockHomework

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 p-3 pb-safe">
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
          <h1 className="text-2xl font-bold text-[#FFB703] mb-1">{getTranslation("homework", language)}</h1>
          <p className="text-sm text-muted-foreground">
            {language === "ar" ? "واجباتك لليوم" : "Your assignments for today"}
          </p>
        </div>

        {/* Homework Content */}
        {todayHomework.length === 0 ? (
          // Empty state with big red "NON"
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
            <div className="mb-6">
              <h2 className="text-6xl font-black text-[#FF3344] mb-3 tracking-wider">NON</h2>
              <p className="text-sm text-muted-foreground max-w-xs">{getTranslation("noHomework", language)}</p>
            </div>
          </div>
        ) : (
          // Homework cards
          <div className="space-y-3">
            {todayHomework.map((homework) => (
              <HomeworkCard key={homework.id} homework={homework} onClick={() => handleHomeworkClick(homework)} />
            ))}
          </div>
        )}
      </div>

      {/* LLM Panel */}
      {showLLMPanel && selectedHomework && (
        <LLMPanel
          isOpen={showLLMPanel}
          onClose={() => setShowLLMPanel(false)}
          context={{
            type: "homework",
            data: selectedHomework,
          }}
        />
      )}
    </div>
  )
}

export default function HomeworkPage() {
  useLanguage() // ensure context is available from RootLayout provider
  return <HomeworkPageContent />
}
