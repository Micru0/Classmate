"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { QrCode, LogIn } from "lucide-react"
import { LanguageProvider } from "@/contexts/language-context"
import { LangToggle } from "@/components/lang-toggle"

export default function LoginPage() {
  const [classCode, setClassCode] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    if (!classCode.trim()) return

    setIsLoading(true)
    // Simulate login process
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Store class code in localStorage for demo
    localStorage.setItem("classCode", classCode)
    localStorage.setItem("isLoggedIn", "true")

    router.push("/home")
  }

  const handleQRScan = () => {
    // Placeholder for QR scanning functionality
    alert("QR Scanner would open here")
  }

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <div className="absolute top-4 right-4">
          <LangToggle />
        </div>

        <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 w-20 h-20 bg-[#5B4BD6] rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl font-bold text-white">CM</span>
            </div>
            <CardTitle className="text-title text-[#6C5CE7] mb-2">ClassMate</CardTitle>
            <p className="text-body text-muted-foreground">AI Tutor for Young Learners</p>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <label htmlFor="classCode" className="block text-lg font-medium mb-2">
                  Enter Class Code
                </label>
                <Input
                  id="classCode"
                  type="text"
                  placeholder="CLASS123"
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value.toUpperCase())}
                  className="h-14 text-lg text-center font-mono tracking-wider"
                  maxLength={10}
                />
              </div>

              <Button
                onClick={handleLogin}
                disabled={!classCode.trim() || isLoading}
                className="w-full h-14 text-button bg-[#6C5CE7] hover:bg-[#5B4BD6] transition-all duration-200 animate-bounce-gentle"
                size="lg"
              >
                <LogIn className="w-5 h-5 mr-2" />
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <Button
              onClick={handleQRScan}
              variant="outline"
              className="w-full h-14 text-button border-2 border-[#059669] text-[#059669] hover:bg-[#059669] hover:text-white transition-all duration-200 bg-transparent"
              size="lg"
            >
              <QrCode className="w-5 h-5 mr-2" />
              Scan QR Code
            </Button>
          </CardContent>
        </Card>
      </div>
    </LanguageProvider>
  )
}
