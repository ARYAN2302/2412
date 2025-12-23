"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles } from "lucide-react"
import Image from "next/image"
import EpisodeCard from "@/components/EpisodeCard"
import VideoModal from "@/components/VideoModal"
import ScriptModal from "@/components/ScriptModal"
import BehindTheScenesModal from "@/components/BehindTheScenesModal"

type ViewType = "opening" | "profile" | "loading" | "main" | "behind-scenes"

export default function NetflixClone() {
  const [currentView, setCurrentView] = useState<ViewType>("opening")
  const [showVideoModal, setShowVideoModal] = useState(false)
  const [videoSource, setVideoSource] = useState("")
  const [showScriptModal, setShowScriptModal] = useState(false)
  const [showBehindTheScenesModal, setShowBehindTheScenesModal] = useState(false)
  const [watchedEpisode1, setWatchedEpisode1] = useState(false)

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <AnimatePresence mode="wait">
        {currentView === "opening" && <OpeningScreen key="opening" onContinue={() => setCurrentView("profile")} />}

        {currentView === "profile" && <ProfileGate key="profile" onProfileClick={() => setCurrentView("loading")} />}

        {currentView === "loading" && <LoadingScreen key="loading" onComplete={() => setCurrentView("main")} />}

        {currentView === "main" && (
          <MainInterface
            key="main"
            onPlayClick={(src) => {
              setVideoSource(src || "/ep 1.mp4")
              setShowVideoModal(true)
              setWatchedEpisode1(true)
            }}
            onScriptClick={() => setShowScriptModal(true)}
            onBehindTheScenesClick={() => setShowBehindTheScenesModal(true)}
            watchedEpisode1={watchedEpisode1}
          />
        )}
      </AnimatePresence>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideoModal && <VideoModal src={videoSource} onClose={() => setShowVideoModal(false)} />}
      </AnimatePresence>

      {/* Script Modal */}
      <AnimatePresence>{showScriptModal && <ScriptModal onClose={() => setShowScriptModal(false)} />}</AnimatePresence>

      {/* Behind The Scenes Modal */}
      <AnimatePresence>
        {showBehindTheScenesModal && <BehindTheScenesModal onClose={() => setShowBehindTheScenesModal(false)} />}
      </AnimatePresence>
    </div>
  )
}

function OpeningScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center min-h-screen px-4 max-w-2xl mx-auto text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="space-y-8"
      >
        <Sparkles className="w-12 h-12 text-[#E50914] mx-auto" />

        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
          Hey, since we still couldn&apos;t watch a movie together after all this time, I thought I&apos;d build you
          your own Netflix.
        </p>

        <p className="text-2xl md:text-3xl text-white font-light">Enjoy the show 👀</p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onContinue}
          className="bg-[#E50914] text-white px-12 py-4 rounded text-lg font-semibold hover:bg-[#f40612] transition-colors mt-8"
        >
          continue
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

function ProfileGate({ onProfileClick }: { onProfileClick: () => void }) {
  const [matchPercentage, setMatchPercentage] = useState(0)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    if (isHovering && matchPercentage < 100) {
      const interval = setInterval(() => {
        setMatchPercentage((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + 2
        })
      }, 20)
      return () => clearInterval(interval)
    } else if (!isHovering) {
      setMatchPercentage(0)
    }
  }, [isHovering, matchPercentage])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center min-h-screen"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-3xl md:text-5xl font-light text-gray-400 mb-12"
      >
        Who&apos;s Watching..
      </motion.h1>

      <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col items-center group cursor-pointer relative"
          onClick={onProfileClick}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="relative w-32 h-32 md:w-40 md:h-40 mb-4 border-2 border-transparent group-hover:border-white transition-all duration-300 rounded-md overflow-hidden">
            <Image
              src="/Anushka.jpg"
              alt="Anushka"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
          <p className="text-xl md:text-2xl text-gray-300 group-hover:text-white transition-colors">Anushka</p>

          {/* Match percentage overlay */}
          <AnimatePresence>
            {matchPercentage > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute top-0 left-0 right-0 text-center text-green-500 font-bold text-2xl"
                style={{ textShadow: "0 0 10px rgba(0,0,0,0.8)" }}
              >
                {matchPercentage}% Match
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col items-center opacity-50 cursor-not-allowed relative"
        >
          <div className="relative w-32 h-32 md:w-40 md:h-40 mb-4 border-2 border-gray-600 rounded-md overflow-hidden grayscale">
            <Image
              src="/aryan.jpg"
              alt="Aryan"
              fill
              unoptimized
              className="object-cover"
            />
            {/* Lock overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
          <p className="text-base md:text-lg text-gray-500 text-center max-w-[180px]">
            Aryan
            <span className="block text-xs mt-1">(unavailable as he is too busy watching you...)</span>
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

function MainInterface({
  onPlayClick,
  onScriptClick,
  onBehindTheScenesClick,
  watchedEpisode1,
}: {
  onPlayClick: (src?: string) => void
  onScriptClick: () => void
  onBehindTheScenesClick: () => void
  watchedEpisode1: boolean
}) {
  const [selectedSeason, setSelectedSeason] = useState("Season 1")
  const [hoveredMatch, setHoveredMatch] = useState(false)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black to-transparent px-4 sm:px-8 md:px-12 py-3 sm:py-4 flex items-center justify-between">
        <div className="flex items-center gap-4 sm:gap-8">
          {/* Netflix Logo */}
          <div className="text-[#E50914] text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            NETFLIX
          </div>
          <div className="hidden sm:flex gap-4 text-xs sm:text-sm">
            <button className="text-white hover:text-gray-300 transition-colors">Home</button>
            <button className="text-white hover:text-gray-300 transition-colors">My List</button>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded overflow-hidden">
            <img
              src="/Anushka.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-[60vh] sm:h-[70vh] md:h-[85vh] w-full">
        <div className="absolute inset-0">
          <img
            src="/title image.png"
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-40 bg-gradient-to-t from-[#141414] to-transparent" />
        </div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative z-10 px-4 sm:px-8 md:px-12 pt-24 sm:pt-32 md:pt-40"
        >
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 sm:mb-4 tracking-wider"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            CHAPTER 21
          </h1>

          {/* Match percentage overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4"
            onMouseEnter={() => setHoveredMatch(true)}
            onMouseLeave={() => setHoveredMatch(false)}
          >
            <motion.span
              animate={{
                scale: hoveredMatch ? [1, 1.2, 1] : 1,
              }}
              transition={{
                duration: 0.8,
                repeat: hoveredMatch ? Number.POSITIVE_INFINITY : 0,
              }}
              className="text-[#46D369] font-bold text-base sm:text-lg md:text-xl"
            >
              97% Match
            </motion.span>
            <span className="text-white/60 text-xs sm:text-sm md:text-base">2024</span>
            <span className="border border-white/40 px-1 sm:px-2 py-0.5 text-white/60 text-xs sm:text-sm">
              Feel-Good
            </span>
          </motion.div>

          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-4 sm:mb-6 max-w-2xl leading-relaxed">
            Two idiots, one story, and zero communication skills.
          </p>
        </motion.div>
      </div>

      {/* Continue Watching Section */}
      {watchedEpisode1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="px-4 sm:px-8 md:px-12 mb-8 sm:mb-12"
        >
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4">Continue Watching for Anushka</h2>
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
            <EpisodeCard
              number={2}
              title="The Director's Note"
              duration="A Letter"
              description="You watched Episode 1. The story continues here. Sometimes the best messages aren't spoken."
              thumbnail="/ep-2.png"
              onPlayClick={onScriptClick}
            />
          </motion.div>
        </motion.div>
      )}

      {/* Top 10 Reasons Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="px-4 sm:px-8 md:px-12 mb-8 sm:mb-12"
      >
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4">Top 10 Reasons Why She's Amazing</h2>
        <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {[
            { num: 1, text: "The way she cares deeply without showing it" },
            { num: 2, text: "Her ability to turn ordinary days into memories" },
            { num: 3, text: "The strength she carries quietly" },
            { num: 4, text: "Her humor when she's comfortable" },
            { num: 5, text: "Her kindness in the small things" },
            { num: 6, text: "The way she listens, really listens" },
            { num: 7, text: "Her ambition, even when she doubts it" },
            { num: 8, text: "Her loyalty to people she values" },
            { num: 9, text: "The parts of her story she hasn't written yet maybe I'll see them too" },
            { num: 10, text: "And the fact she has no idea how much she matters" },
          ].map((reason) => (
            <motion.div
              key={reason.num}
              whileHover={{ scale: 1.05 }}
              className="relative flex-shrink-0 w-48 sm:w-56 md:w-64 h-32 sm:h-36 md:h-40 rounded overflow-hidden cursor-pointer group"
            >
              <img
                src={`/reason-.jpg?key=5sh9l&height=200&width=300&query=reason-${reason.num}`}
                alt={`Reason ${reason.num}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              <div className="absolute top-2 sm:top-3 left-2 sm:left-3 text-[#E50914] font-['Bebas_Neue'] text-5xl sm:text-6xl md:text-7xl leading-none">
                {reason.num}
              </div>
              <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3 text-white text-xs sm:text-sm font-medium">
                {reason.text}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Episodes Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="px-4 sm:px-8 md:px-12 mb-8 sm:mb-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 gap-3">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">Episodes</h2>
          <select
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(e.target.value)}
            className="bg-[#2a2a2a] text-white px-3 sm:px-4 py-2 rounded border border-white/20 text-sm sm:text-base w-full sm:w-auto"
          >
            <option>Season 1</option>
            <option>Season 2: Coming Soon</option>
          </select>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {/* Episode 1 */}
          <EpisodeCard
            number={1}
            title="Chapter 21: How Time Passed"
            duration="5m 23s"
            description="679 days, remembered the only way they could be."
            thumbnail="/ep-1.png"
            onPlayClick={() => onPlayClick("/ep 1.mp4")}
          />

          {/* Episode 2 */}
          <EpisodeCard
            number={2}
            title="Chapter 21: What Stayed"
            duration="A Letter"
            description="A reflection on growth, clarity, and what this year revealed."
            thumbnail="/ep-2.png"
            onPlayClick={() => onPlayClick("/ep 2.mp4")}
          />

          {/* Episode 3 */}
          <EpisodeCard
            number={3}
            title="Director's Note"
            duration="Personal"
            description="Sometimes the best messages aren't spoken. Words that couldn't be said face-to-face."
            thumbnail="/ep-2.png"
            onPlayClick={onScriptClick}
          />
        </div>
      </motion.div>

      {/* Coming Soon Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="px-4 sm:px-8 md:px-12 mb-8 sm:mb-12"
      >
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4">Coming Soon</h2>
        <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {[
            { title: "Buying me a wallet", desc: "A long-pending transaction. Interest is accruing." },
            { title: "Finally watching that movie", desc: "Better late than never. Or maybe perfect timing." },
            { title: "The Design Roadmap Doc", desc: "Because even ideas deserve their own universe." },
            { title: "The Future?", desc: "No spoilers. But the trailer looks promising." },
          ].map((episode, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="relative flex-shrink-0 w-48 sm:w-56 md:w-64 h-36 sm:h-40 md:h-44 rounded overflow-hidden cursor-pointer"
            >
              <img
                src={`/coming-soon-.jpg?key=17eow&height=250&width=350&query=coming-soon-${idx + 1}`}
                alt={episode.title}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3">
                <div className="text-white font-semibold text-sm sm:text-base mb-1">{episode.title}</div>
                <div className="text-white/60 text-xs sm:text-sm">{episode.desc}</div>
              </div>
              <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-[#E50914] text-white text-xs px-2 py-1 rounded">
                Coming Soon
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AI Recommendation Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="px-4 sm:px-8 md:px-12 pb-12 sm:pb-16"
      >
        <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 rounded-lg p-4 sm:p-6 border border-purple-500/30">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-3 sm:mb-4">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
              AI Recommendation — New Version
            </div>
            <p className="text-white/80 text-xs sm:text-sm">Why You Might Like This</p>
          </div>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            Our algorithm detected high emotional engagement in stories centered around timing, personal growth, and
            connections that survive distance and silence. Viewers who appreciate subtle romance, real mistakes, and
            second chances tend to connect deeply with narratives like this.
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [messageIndex, setMessageIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  const messages = [
    "Buffering… sorting memories…",
    "Loading feelings…",
    "Rewinding time…",
    "Analyzing chemistry… 99% match",
    "Skipping to the good part…",
    "Calculating probability of shared smiles…",
    "Encrypting secret glances…",
    "Establishing connection from Floor 2 to Floor 4…",
    "Compiling inside jokes…",
    "Optimizing for maximum heart rate…",
  ]

  useEffect(() => {
    // Rotate messages every 800ms
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length)
    }, 800)

    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(messageInterval)
          clearInterval(progressInterval)
          setTimeout(onComplete, 500) // Small delay before showing main content
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => {
      clearInterval(messageInterval)
      clearInterval(progressInterval)
    }
  }, [onComplete, messages.length])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-screen px-4"
    >
      {/* Netflix-style spinner */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 1.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="w-16 h-16 border-4 border-gray-800 border-t-[#E50914] rounded-full mb-8"
      />

      {/* Rotating message */}
      <AnimatePresence mode="wait">
        <motion.p
          key={messageIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="text-lg md:text-xl text-gray-400 text-center max-w-md mb-8"
        >
          {messages[messageIndex]}
        </motion.p>
      </AnimatePresence>

      {/* Progress bar */}
      <div className="w-full max-w-md bg-gray-800 rounded-full h-1 overflow-hidden">
        <motion.div
          className="h-full bg-[#E50914]"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
    </motion.div>
  )
}
