"use client"

import { Play } from "lucide-react"
import Image from "next/image"

export default function EpisodeCard({
  number,
  title,
  duration,
  description,
  thumbnail,
  onPlayClick,
}: {
  number: number
  title: string
  duration: string
  description: string
  thumbnail: string
  onPlayClick?: () => void
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 p-4 rounded bg-[#2a2a2a] hover:bg-[#333333] transition-colors group">
      {/* Thumbnail */}
      <div className="relative w-full md:w-40 aspect-video md:h-24 flex-shrink-0 rounded overflow-hidden bg-black/50">
        <Image src={thumbnail || "/placeholder.svg"} alt={title} fill unoptimized className="object-cover" />
        <button
          onClick={onPlayClick}
          className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Play className="w-12 h-12 text-white fill-white" />
        </button>
      </div>

      {/* Episode Info */}
      <div className="flex-1">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-base md:text-lg font-semibold">
              {number}. {title}
            </h3>
            <p className="text-sm text-gray-400">{duration}</p>
          </div>
        </div>
        <p className="text-sm text-gray-300">{description}</p>
      </div>
    </div>
  )
}
