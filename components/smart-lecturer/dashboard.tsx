"use client"

import { useRef, useState } from "react"
import { motion } from "framer-motion"
import ReactPlayer from "react-player/youtube"
import { VideoPlayer } from "./video-player"
import { LectureNavigator } from "./lecture-navigator"
import { ProfessorChat } from "./professor-chat"
import { StudySnaps } from "./study-snaps"
import { KnowledgeMap } from "./knowledge-map"

interface DashboardProps {
  videoUrl: string
}

function parseTimestamp(timestamp: string): number {
  const parts = timestamp.split(":").map(Number)
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1]
  } else if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2]
  }
  return 0
}

export function Dashboard({ videoUrl }: DashboardProps) {
  const playerRef = useRef<ReactPlayer>(null)
  const [showFlashcards, setShowFlashcards] = useState(false)
  const [showKnowledgeMap, setShowKnowledgeMap] = useState(false)

  const handleSeek = (timestamp: string) => {
    const seconds = parseTimestamp(timestamp)
    if (playerRef.current) {
      playerRef.current.seekTo(seconds, "seconds")
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex h-[calc(100vh-4rem)]"
    >
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden p-6">
        {/* Video Player */}
        <div className="mb-6">
          <VideoPlayer ref={playerRef} url={videoUrl} />
        </div>

        {/* Study Tools Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 overflow-auto">
          <StudySnaps
            isVisible={showFlashcards}
            onGenerate={() => setShowFlashcards(true)}
          />
          <KnowledgeMap
            isVisible={showKnowledgeMap}
            onGenerate={() => setShowKnowledgeMap(true)}
          />
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-96 border-l border-border bg-sidebar flex flex-col">
        {/* Lecture Navigator - Top */}
        <div className="flex-1 overflow-hidden">
          <LectureNavigator onSeek={handleSeek} />
        </div>

        {/* Professor Chat - Bottom */}
        <div className="h-96 overflow-hidden">
          <ProfessorChat onSeek={handleSeek} />
        </div>
      </div>
    </motion.div>
  )
}
