"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

interface EntitlementsState {
  ownedTextbookIds: Set<string>
}

interface EntitlementsContextValue {
  ownedTextbookIds: Set<string>
  isTextbookOwned: (textbookId: string) => boolean
  isChapterOwned: (chapter: { textbookId: string }) => boolean
  isChapterAccessible: (chapter: { textbookId: string; index: number }) => boolean
  purchaseTextbook: (textbookId: string) => void
}

const STORAGE_KEY = "cm_entitlements_v1"

const EntitlementsContext = createContext<EntitlementsContextValue | undefined>(undefined)

export function EntitlementsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<EntitlementsState>({ ownedTextbookIds: new Set<string>() })

  // Initialize from localStorage; default own Arabic Literature (textbookId: "8") for demo
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as { ownedTextbookIds: string[] }
        setState({ ownedTextbookIds: new Set(parsed.ownedTextbookIds) })
      } else {
        const initial = new Set<string>(["8"]) // Demo: own Modern Arabic Literature
        setState({ ownedTextbookIds: initial })
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ownedTextbookIds: Array.from(initial) }))
      }
    } catch {
      const fallback = new Set<string>(["8"]) // best-effort fallback
      setState({ ownedTextbookIds: fallback })
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ownedTextbookIds: Array.from(state.ownedTextbookIds) })
      )
    } catch {}
  }, [state])

  const isTextbookOwned = useCallback(
    (textbookId: string) => {
      return state.ownedTextbookIds.has(textbookId)
    },
    [state.ownedTextbookIds]
  )

  const isChapterOwned = useCallback(
    (chapter: { textbookId: string }) => {
      return state.ownedTextbookIds.has(chapter.textbookId)
    },
    [state.ownedTextbookIds]
  )

  // Demo rule: first two chapters (index <= 2) are accessible even if not owned
  const isChapterAccessible = useCallback(
    (chapter: { textbookId: string; index: number }) => {
      if (state.ownedTextbookIds.has(chapter.textbookId)) return true
      return chapter.index <= 2
    },
    [state.ownedTextbookIds]
  )

  const purchaseTextbook = useCallback((textbookId: string) => {
    setState((prev) => {
      if (prev.ownedTextbookIds.has(textbookId)) return prev
      const next = new Set(prev.ownedTextbookIds)
      next.add(textbookId)
      return { ownedTextbookIds: next }
    })
  }, [])

  const value = useMemo<EntitlementsContextValue>(
    () => ({ ownedTextbookIds: state.ownedTextbookIds, isTextbookOwned, isChapterOwned, isChapterAccessible, purchaseTextbook }),
    [state.ownedTextbookIds, isTextbookOwned, isChapterOwned, isChapterAccessible, purchaseTextbook]
  )

  return <EntitlementsContext.Provider value={value}>{children}</EntitlementsContext.Provider>
}

export function useEntitlements() {
  const ctx = useContext(EntitlementsContext)
  if (!ctx) throw new Error("useEntitlements must be used within EntitlementsProvider")
  return ctx
}


