"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { LangToggle } from "@/components/lang-toggle"
import { GiantOptionButton } from "@/components/giant-option-button"
import { Calendar, BookOpen, Target } from "lucide-react"

export default function HomePage() {
  const router = useRouter()
  useLanguage() // ensure context consumption from RootLayout provider

  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem("isLoggedIn")
    if (!isLoggedIn) {
      router.push("/")
    }
  }, [router])

  const handleOptionClick = (path: string) => {
    router.push(path)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-3 pb-safe flex flex-col">
        <div className="absolute top-3 right-3">
          <LangToggle />
        </div>

        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mx-auto mb-4 w-16 h-16 bg-gradient-to-br from-[#6C5CE7] to-[#06D6A0] rounded-full flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold text-white">CM</span>
            </div>
            <h1 className="text-2xl font-bold text-[#6C5CE7] mb-1">ClassMate</h1>
          </div>

          <div className="grid gap-4 w-full">
            <GiantOptionButton
              icon={Calendar}
              label="Homework"
              labelAr="الواجب"
              color="#FFB703"
              onClick={() => handleOptionClick("/homework")}
            />

            <GiantOptionButton
              icon={BookOpen}
              label="Chapters"
              labelAr="الفصول"
              color="#06D6A0"
              onClick={() => handleOptionClick("/chapters")}
            />

            <GiantOptionButton
              icon={Target}
              label="Practice"
              labelAr="التدريب"
              color="#FF6F91"
              onClick={() => handleOptionClick("/practice")}
            />
          </div>
        </div>
      </div>
  )
}
