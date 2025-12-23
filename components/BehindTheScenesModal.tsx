"use client"

import { motion } from "framer-motion"
import { X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

export default function BehindTheScenesModal({ onClose }: { onClose: () => void }) {
  const [commentaryEnabled, setCommentaryEnabled] = useState<{ [key: number]: boolean }>({})

  const scenes = [
    {
      img: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1200",
      title: "The Late Night Coding Session",
      commentary: "I stayed up till 4 AM debugging this. Worth every second just to see you smile.",
    },
    {
      img: "https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?q=80&w=1200",
      title: "The Typography Crisis",
      commentary: "Changed the font 47 times. Yes, I counted. Yes, I have a problem.",
    },
    {
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200",
      title: "The Failed First Attempt",
      commentary: "This was version 1. It was terrible. But I kept going because you deserve the best.",
    },
    {
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200",
      title: "The Moment of Doubt",
      commentary: "Almost gave up here. Then remembered how you never give up on your dreams.",
    },
    {
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200",
      title: "The Final Push",
      commentary: "Last sprint before your birthday. Coffee count: lost track. Excitement level: maximum.",
    },
    {
      img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200",
      title: "Testing On All Devices",
      commentary: "Made sure it works perfectly on your phone. Because I know you'll check it there first.",
    },
  ]

  const toggleCommentary = (index: number) => {
    setCommentaryEnabled((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 overflow-y-auto"
    >
      <div className="min-h-screen px-4 md:px-12 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8 sticky top-0 bg-black/90 backdrop-blur-sm py-4 z-10">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-2">Behind The Scenes</h2>
              <p className="text-gray-400 text-sm">
                The making of your Netflix. Bloopers, silly moments, and way too much coffee.
              </p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X className="w-8 h-8 text-white" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scenes.map((scene, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#2a2a2a] rounded-lg overflow-hidden group"
              >
                <div className="relative h-64">
                  <Image
                    src={scene.img || "/placeholder.svg"}
                    alt={scene.title}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                  {commentaryEnabled[i] && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-black/80 flex items-center justify-center p-6"
                    >
                      <p className="text-white text-center italic font-handwriting text-lg">
                        &quot;{scene.commentary}&quot;
                      </p>
                    </motion.div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-white font-semibold mb-2">{scene.title}</h3>
                  <button
                    onClick={() => toggleCommentary(i)}
                    className="text-sm text-[#E50914] hover:text-[#f40612] transition-colors"
                  >
                    {commentaryEnabled[i] ? "Hide" : "Show"} Director&apos;s Commentary
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center text-gray-400 text-sm space-y-2">
            <p>No PDFs were harmed in the making of this Netflix clone.</p>
            <p className="text-xs">(But several cups of coffee sacrificed their lives.)</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
