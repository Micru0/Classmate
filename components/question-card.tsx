"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { VideoPlayer } from "@/components/video-player"
import type { PracticeItem } from "@/lib/mock-data"
import { CheckCircle, XCircle, Lightbulb } from "lucide-react"

interface QuestionCardProps {
  question: PracticeItem
  selectedAnswer?: string
  showResult?: boolean
  onAnswerSelect: (answer: string) => void
}

export function QuestionCard({ question, selectedAnswer, showResult = false, onAnswerSelect }: QuestionCardProps) {
  const { language } = useLanguage()

  const prompt = language === "ar" ? question.promptAr : question.prompt
  const options = language === "ar" ? question.optionsAr : question.options
  const correctAnswer = language === "ar" ? question.answerAr : question.answer
  const explanation = language === "ar" ? question.explanationAr : question.explanation

  const isCorrect = selectedAnswer === correctAnswer
  const isAnswered = selectedAnswer !== undefined

  return (
    <Card className="bg-white/90 backdrop-blur-sm border-2 border-[#FF6F91]/20 shadow-lg">
      <CardContent className="p-4">
        {/* Question */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-[#FF6F91] mb-3 leading-tight">{prompt}</h3>
        </div>

        {question.videoUrl && question.videoTitle && question.videoTitleAr && (
          <div className="mb-4">
            <VideoPlayer
              videoUrl={question.videoUrl}
              title={question.videoTitle}
              titleAr={question.videoTitleAr}
              className="w-full"
            />
          </div>
        )}

        {/* Options for MCQ */}
        {question.type === "mcq" && options && (
          <div className="space-y-2 mb-4">
            {options.map((option, index) => {
              const isSelected = selectedAnswer === option
              const isCorrectOption = option === correctAnswer
              const showCorrect = showResult && isCorrectOption
              const showIncorrect = showResult && isSelected && !isCorrectOption

              return (
                <Button
                  key={index}
                  onClick={() => !showResult && onAnswerSelect(option)}
                  disabled={showResult}
                  className={`w-full h-auto p-3 text-left justify-start transition-all duration-300 ${
                    showCorrect
                      ? "bg-green-100 border-green-500 text-green-800 hover:bg-green-100"
                      : showIncorrect
                        ? "bg-red-100 border-red-500 text-red-800 hover:bg-red-100"
                        : isSelected
                          ? "bg-[#FF6F91] text-white border-[#FF6F91]"
                          : "bg-white border-gray-300 text-gray-700 hover:border-[#FF6F91] hover:bg-[#FF6F91]/5"
                  } border-2 rounded-xl font-medium text-sm`}
                  variant="outline"
                >
                  <div className="flex items-center gap-3 w-full">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        showCorrect
                          ? "bg-green-500 text-white"
                          : showIncorrect
                            ? "bg-red-500 text-white"
                            : isSelected
                              ? "bg-white text-[#FF6F91]"
                              : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="flex-1">{option}</span>
                    {showCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                    {showIncorrect && <XCircle className="w-5 h-5 text-red-600" />}
                  </div>
                </Button>
              )
            })}
          </div>
        )}

        {/* Result Feedback */}
        {showResult && isAnswered && (
          <div className="space-y-3">
            <div
              className={`p-3 rounded-xl border-2 ${
                isCorrect ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                {isCorrect ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600" />
                )}
                <span className="font-bold text-sm">
                  {isCorrect
                    ? language === "ar"
                      ? "صحيح!"
                      : "Correct!"
                    : language === "ar"
                      ? "حاول مرة أخرى!"
                      : "Try Again!"}
                </span>
              </div>
            </div>

            {/* Explanation */}
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-3">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-800 mb-1 text-sm">
                    {language === "ar" ? "التفسير:" : "Explanation:"}
                  </h4>
                  <p className="text-blue-700 leading-relaxed text-sm">{explanation}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
