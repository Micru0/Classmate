"use client"

import { useState } from "react"
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

interface VideoPlayerProps {
  videoUrl: string
  title: string
  titleAr: string
  className?: string
}

export function VideoPlayer({ videoUrl, title, titleAr, className = "" }: VideoPlayerProps) {
  const { language } = useLanguage()
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  const displayTitle = language === "ar" ? titleAr : title

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    // In a real implementation, this would control the video element
  }

  const handleMute = () => {
    setIsMuted(!isMuted)
    // In a real implementation, this would control the video element
  }

  return (
    <div className={`bg-gray-900 rounded-xl overflow-hidden ${className}`}>
      {/* Video Title */}
      <div className="p-3 bg-gray-800">
        <h3 className="text-white text-sm font-medium text-pretty">{displayTitle}</h3>
      </div>

      {/* Video Container */}
      <div className="relative aspect-video bg-gray-700 flex items-center justify-center">
        {/* Placeholder for video - in real implementation, use <video> element */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 opacity-20" />
        <div className="text-white text-center">
          <div className="text-4xl mb-2">🎥</div>
          <div className="text-sm opacity-75">Video Content</div>
        </div>

        {/* Video Controls Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center group">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handlePlayPause}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-4 transition-all duration-200"
            >
              {isPlaying ? <Pause className="w-8 h-8 text-white" /> : <Play className="w-8 h-8 text-white ml-1" />}
            </button>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={handlePlayPause} className="text-white hover:text-blue-300 transition-colors">
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>

              <button onClick={handleMute} className="text-white hover:text-blue-300 transition-colors">
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>

            <button className="text-white hover:text-blue-300 transition-colors">
              <Maximize className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-2 bg-white bg-opacity-20 rounded-full h-1">
            <div className="bg-blue-400 h-1 rounded-full w-1/3 transition-all duration-300" />
          </div>
        </div>
      </div>
    </div>
  )
}
