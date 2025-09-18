"use client"

import { useState } from "react"
import { Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useLanguage } from "@/contexts/language-context"
import { getTranslation } from "@/lib/i18n"
import { useEntitlements } from "@/contexts/entitlements-context"
import { PurchaseSheet } from "@/components/purchase-sheet"

interface EntitlementLockProps {
  textbookId: string
  productTitle: string
  productTitleAr: string
  previewImageUrl?: string
  children?: React.ReactNode
}

export function EntitlementLock({ textbookId, productTitle, productTitleAr, previewImageUrl, children }: EntitlementLockProps) {
  const { language } = useLanguage()
  const { isTextbookOwned, purchaseTextbook } = useEntitlements()
  const [open, setOpen] = useState(false)

  if (isTextbookOwned(textbookId)) {
    return <>{children}</>
  }

  return (
    <TooltipProvider>
      <div className="relative">
        <Card className="opacity-70 pointer-events-none">
          <CardContent className="p-4">{children}</CardContent>
        </Card>

        {/* Full-surface click overlay to open purchase dialog */}
        <div className="absolute inset-0 z-10 pointer-events-auto">
          <button
            onClick={() => setOpen(true)}
            aria-label={getTranslation("lockedTooltip", language)}
            className="w-full h-full rounded-lg focus:outline-none"
          />
        </div>

        {/* Lock icon indicator (also clickable) */}
        <div className="absolute top-2 right-2 pointer-events-auto z-20">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => setOpen(true)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border bg-white/90 shadow"
                aria-label={getTranslation("lockedTooltip", language)}
              >
                <Lock className="w-4 h-4 text-gray-700" />
              </button>
            </TooltipTrigger>
            <TooltipContent>{getTranslation("lockedTooltip", language)}</TooltipContent>
          </Tooltip>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="sm:max-w-[420px] p-0 overflow-hidden">
            {previewImageUrl && (
              <img src={previewImageUrl} alt={productTitle} className="w-full h-40 object-cover" />
            )}
            <div className="p-4 space-y-3">
              <DialogHeader className="text-left">
                <DialogTitle>
                  {language === "ar" ? productTitleAr : productTitle}
                </DialogTitle>
              </DialogHeader>
              <p className="text-sm text-muted-foreground">
                {language === "ar"
                  ? "هذا المحتوى مقفل. قم بالشراء لفتحه بالكامل."
                  : "This content is locked. Purchase to unlock full access."}
              </p>
              <div className="flex gap-2">
                <Button onClick={() => setOpen(false)} variant="outline" className="flex-1">
                  {language === "ar" ? "إلغاء" : "Cancel"}
                </Button>
                <Button
                  onClick={() => {
                    purchaseTextbook(textbookId)
                    setOpen(false)
                  }}
                  className="flex-1 bg-[var(--brand)] hover:bg-[var(--color-brand-dark)]"
                >
                  {language === "ar" ? "شراء" : "Purchase"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  )
}


