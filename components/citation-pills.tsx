"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import type { Citation } from "@/lib/mock-data"
import { X, FileText } from "lucide-react"

interface CitationPillsProps {
  citations: Citation[]
}

export function CitationPills({ citations }: CitationPillsProps) {
  const { language } = useLanguage()
  const [selectedCitation, setSelectedCitation] = useState<Citation | null>(null)

  const handleCitationClick = (citation: Citation) => {
    setSelectedCitation(citation)
  }

  const closeCitationPreview = () => {
    setSelectedCitation(null)
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {citations.map((citation) => (
          <Button
            key={citation.id}
            onClick={() => handleCitationClick(citation)}
            variant="outline"
            size="sm"
            className="h-8 px-3 rounded-full bg-[#06D6A0]/10 border-[#06D6A0]/30 text-[#06D6A0] hover:bg-[#06D6A0]/20 text-xs font-medium"
          >
            <FileText className="w-3 h-3 mr-1" />
            {language === "ar" ? "فصل" : "Ch."} {citation.chapterId} • {language === "ar" ? "ص" : "p."}{" "}
            {citation.pageStart}
            {citation.pageEnd !== citation.pageStart && `-${citation.pageEnd}`}
          </Button>
        ))}
      </div>

      {/* Citation Preview Modal */}
      {selectedCitation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md max-h-[80vh] overflow-hidden shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-[#06D6A0] to-[#00C2FF] text-white">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{language === "ar" ? "معاينة المرجع" : "Citation Preview"}</CardTitle>
                <Button
                  onClick={closeCitationPreview}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-sm opacity-90">
                {language === "ar" ? "الصفحات" : "Pages"} {selectedCitation.pageStart}
                {selectedCitation.pageEnd !== selectedCitation.pageStart && `-${selectedCitation.pageEnd}`}
              </p>
            </CardHeader>
            <CardContent className="p-6">
              <div className="prose prose-sm max-w-none">
                <p className="text-body leading-relaxed">
                  {language === "ar" ? selectedCitation.snippetAr : selectedCitation.snippet}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
