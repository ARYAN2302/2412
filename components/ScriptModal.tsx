"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

const scriptLines = [
  "Subject: Chapter 21",
  "",
  "Dear Anushka,",
  "",
  "Happy Birthday ❤️",
  "",
  "679 days. Almost two years since a simple conversation spiraled into something neither of us could define properly, yet somehow, we kept choosing to return to it.",
  "",
  "This year wasn't simple. We laughed like idiots at times, and at other times we built walls taller than the Burj Khalifa for absolutely no reason. We misread signals, mismanaged timing, and let ego speak louder than honesty. Us.",
  "",
  "But even in the mess, in the pauses, and in the stubborn silence, one thing never changed: My respect for you.",
  "",
  "Not just for the version the world sees, but for the version who fights quietly, who dreams boldly, and who carried herself through stress and doubt that would have broken someone less resilient. And yes whether you realized it or not you carried me through some of my own turmoil too. You pushed us, sometimes without meaning to, and we grew from it.",
  "",
  "Now, about us.",
  "",
  "I'm not trying to rewrite the past. We both know that version needs to end. But I'd be lying if I said I didn't see potential in a reset. Not the chaotic one. Not the one full of question marks. But the quieter one. The steady one.",
  "",
  "A version built on honesty instead of assumption, and maturity instead of fear or Guilt.",
  "",
  'So, here\'s the part where I get a little bold: I believe in your ambition. I believe in your future. And maybe—just maybe—I believe in a future "us" too. The one that knows timing matters, communication matters, and effort matters most of all.',
  "",
  "And yes incase forgot you still owe me a wallet and that movie night😁. And I'm still convinced I'd win every argument we avoided because you'd get annoyed and change the topic.",
  "",
  "But for today, no pressure or demands. Just an open door, not a push.",
  "",
  "Because the best things aren't forced. They're rediscovered.",
  "",
  "Thank you for the 679 days for the laughter, the lessons, the silence, and for being the one person who managed to matter this much.",
  "So here is a promise from my side i always intend to keep doesn't matter if anyone believes or trust or not i will always have faith in you and i will continue walking by your side just sitting on the fence.",
  "",
  "Here's to you. To the strength you hide behind that stubborn front, to the softness you pretend doesn't exist, and to a year where you get every good thing you're working for. And don't worry about falling when you take a big leap in your career i will be there catch you.😉",
  "",
  "",
  "Happy Birthday, Anushka.",
  "",
  "— Aryan",
]

export default function ScriptModal({ onClose }: { onClose: () => void }) {
  const [visibleLines, setVisibleLines] = useState<number>(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev < scriptLines.length) {
          return prev + 1
        }
        clearInterval(interval)
        return prev
      })
    }, 150) // Each line fades in every 150ms

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black p-4 sm:p-6 md:p-8"
    >
      <button
        onClick={onClose}
        className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 p-2 hover:bg-white/10 rounded-full transition-colors"
      >
        <X className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
      </button>

      <div className="max-w-3xl w-full max-h-[85vh] sm:max-h-[80vh] overflow-y-auto px-4 sm:px-6">
        <div className="font-handwriting text-white space-y-3 sm:space-y-4 text-base sm:text-lg md:text-xl leading-relaxed">
          <AnimatePresence>
            {scriptLines.slice(0, visibleLines).map((line, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className={`${line === "" ? "h-2 sm:h-4" : ""} ${
                  line.startsWith("Subject:") ? "font-bold text-lg sm:text-xl md:text-2xl text-[#E50914]" : ""
                } ${line.startsWith("Dear") ? "font-semibold mt-4 sm:mt-6" : ""} ${
                  line === "Happy Birthday ❤️"
                    ? "text-xl sm:text-2xl md:text-3xl font-bold text-[#E50914] text-center my-4 sm:my-6"
                    : ""
                } ${line.startsWith("—") ? "text-right text-gray-400 italic mt-6 sm:mt-8 text-lg sm:text-xl" : ""} ${
                  line === "Happy Birthday, Anushka."
                    ? "text-center font-bold text-lg sm:text-xl md:text-2xl mt-4 sm:mt-6"
                    : ""
                }`}
              >
                {line}
              </motion.p>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
