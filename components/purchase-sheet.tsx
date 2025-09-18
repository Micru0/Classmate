"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useLanguage } from "@/contexts/language-context"

interface PurchaseSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  productTitle: string
  productTitleAr: string
  onConfirm: () => void
}

export function PurchaseSheet({ open, onOpenChange, productTitle, productTitleAr, onConfirm }: PurchaseSheetProps) {
  const { language } = useLanguage()
  const [loading, setLoading] = useState(false)

  const title = language === "ar" ? productTitleAr : productTitle

  const handleConfirm = async () => {
    setLoading(true)
    // simulate latency
    setTimeout(() => {
      onConfirm()
      setLoading(false)
      onOpenChange(false)
    }, 600)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl">
        <DialogHeader>
          <DialogTitle>{language === "ar" ? "تأكيد الشراء (تجريبي)" : "Confirm purchase (demo)"}</DialogTitle>
          <DialogDescription>
            {language === "ar" ? "سيتم فتح هذا المحتوى مقابل ٢ د.ك:" : "This content will be unlocked for 2 KWD:"}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 p-3 rounded-xl border bg-muted">
          <p className="font-semibold">{title}</p>
          <p className="text-sm text-muted-foreground">{language === "ar" ? "السعر: ٢ د.ك" : "Price: 2 KWD"}</p>
        </div>

        <DialogFooter className="gap-2 sm:gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="h-12">
            {language === "ar" ? "إلغاء" : "Cancel"}
          </Button>
          <Button onClick={handleConfirm} className="h-12 bg-[var(--brand)] hover:bg-[var(--color-brand-dark)]" disabled={loading}>
            {language === "ar" ? "تأكيد الشراء (تجريبي)" : "Confirm purchase (demo)"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}


