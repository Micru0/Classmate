"use client"

import { useMemo } from "react"
import { mockCitations } from "@/lib/mock-data"

interface ChapterScopeChunk {
  id: string
  pageStart: number
  pageEnd: number
  snippet: string
  snippetAr: string
}

export function useChapterScope(productId: string) {
  // For demo: return top 3 citation chunks for the chapter id
  const topChunks: ChapterScopeChunk[] = useMemo(() => {
    const items = mockCitations.filter((c) => c.chapterId === productId)
    return items.slice(0, 3)
  }, [productId])

  return { topChunks }
}


