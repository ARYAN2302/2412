"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function VideoModal({ src, onClose }: { src: string; onClose: () => void }) {
  const [showSkipIntro, setShowSkipIntro] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    // Hide skip intro button after 5 seconds
    const timer = setTimeout(() => {
      setShowSkipIntro(false)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  const handleSkipIntro = () => {
    toast({
      title: "Nice try!",
      description: "You can't skip this part.",
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
    >
      <button
        onClick={onClose}
        className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 p-2 hover:bg-white/10 rounded-full transition-colors"
      >
        <X className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
      </button>

      {/* Skip Intro Button */}
      {showSkipIntro && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={handleSkipIntro}
          className="absolute bottom-20 right-4 sm:bottom-24 sm:right-12 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 sm:px-6 sm:py-2 rounded font-semibold transition-colors border border-white/30 text-sm sm:text-base"
        >
          Skip Intro
        </motion.button>
      )}

      <video
        controls
        autoPlay
        className="w-full max-w-5xl aspect-video"
        src={src}
      >
        Your browser does not support the video tag.
      </video>
    </motion.div>
  )
}
