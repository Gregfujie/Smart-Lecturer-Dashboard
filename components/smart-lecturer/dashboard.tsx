"use client"

import { useRef, useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels"
import ReactPlayer from "react-player"
import { LectureNavigator } from "./lecture-navigator"
import { ProfessorChat } from "./professor-chat"
import { StudySnaps } from "./study-snaps"
import { KnowledgeMap } from "./knowledge-map"
import { LectureBlueprint, Flashcard } from "@/lib/schemas"
import { useIsMobile } from "@/hooks/use-mobile"

interface DashboardProps {
  videoUrl: string
  lectureBlueprint: LectureBlueprint
  flashcards?: Flashcard[]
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

export function Dashboard({ videoUrl, lectureBlueprint, flashcards }: DashboardProps) {
  const playerRef = useRef<any>(null)
  const isMobile = useIsMobile()
  const [showFlashcards, setShowFlashcards] = useState(false)
  const [showKnowledgeMap, setShowKnowledgeMap] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  const handleSeek = (timestamp: string) => {
    const seconds = parseTimestamp(timestamp)
    if (playerRef.current) {
      if (playerRef.current.seekTo) {
        playerRef.current.seekTo(seconds, "seconds")
      }
      else {
        playerRef.current.currentTime = seconds;
      }
    }
  }

  if (isMobile) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0, delay: 0 }}
        className="min-h-[calc(100vh-4rem)] w-full overflow-y-auto bg-background p-4 pb-20"
      >
        <div className="flex flex-col gap-6">
          {/* Video Player */}
          <div className="w-full aspect-video rounded-lg border border-border bg-card overflow-hidden shadow-sm">
            <ReactPlayer
              ref={playerRef}
              src={videoUrl}
              width="100%"
              height="100%"
              controls
            />
          </div>

          {/* Study Tools */}
          <div className="flex flex-col gap-6">
            <StudySnaps
              isVisible={showFlashcards}
              onGenerate={() => setShowFlashcards(true)}
              flashcards={flashcards}
            />
            <KnowledgeMap
              isVisible={showKnowledgeMap}
              onGenerate={() => setShowKnowledgeMap(true)}
              data={lectureBlueprint}
            />
          </div>

          {/* Navigator (Natural Height) */}
          <div className="rounded-lg border border-border bg-card overflow-hidden shadow-sm">
             {/* Add a min-height or max-height if preferred, but existing internal ScrollArea handles max-height */}
             <LectureNavigator onSeek={handleSeek} blueprint={lectureBlueprint} />
          </div>

          {/* Chat (Fixed Height for usability) */}
          <div className="h-[600px] rounded-lg border border-border bg-card overflow-hidden shadow-sm">
            <ProfessorChat onSeek={handleSeek} blueprint={lectureBlueprint} />
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="h-[calc(100vh-4rem)] w-full overflow-hidden"
    >
      <PanelGroup direction="horizontal">
        {/* Main Content Area */}
        <Panel defaultSize={75} minSize={50}>
          <PanelGroup direction="vertical">
            {/* Video Player */}
            <Panel defaultSize={60} minSize={30}>
              <div className="h-full p-6 pb-3">
                <div className="h-full w-full overflow-hidden rounded-lg border border-border bg-card">
                  <ReactPlayer
                    ref={playerRef}
                    src={videoUrl}
                    width="100%"
                    height="100%"
                    controls
                  />
                </div>
              </div>
            </Panel>

            <PanelResizeHandle className="relative flex h-2 w-full items-center justify-center bg-transparent hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-center rounded-sm bg-border px-2 py-0.5">
                <div className="h-1 w-8 rounded-full bg-muted-foreground/20" />
              </div>
            </PanelResizeHandle>

            {/* Study Tools Grid */}
            <Panel defaultSize={40} minSize={30}>
              <div className="h-full grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 pt-3 overflow-auto">
                <StudySnaps
                  isVisible={showFlashcards}
                  onGenerate={() => setShowFlashcards(true)}
                  flashcards={flashcards}
                />
                <KnowledgeMap
                  isVisible={showKnowledgeMap}
                  onGenerate={() => setShowKnowledgeMap(true)}
                  data={lectureBlueprint}
                />
              </div>
            </Panel>
          </PanelGroup>
        </Panel>

        <PanelResizeHandle className="relative flex w-2 flex-col items-center justify-center bg-transparent hover:bg-muted/50 transition-colors">
          <div className="flex h-8 w-1 flex-col items-center justify-center rounded-full bg-muted-foreground/20" />
        </PanelResizeHandle>

        {/* Right Sidebar */}
        <Panel defaultSize={25} minSize={20} maxSize={40} className="bg-sidebar border-l border-border">
          <PanelGroup direction="vertical">
            <Panel defaultSize={40} minSize={20} className="border-b border-border">
              <div className="h-full overflow-hidden">
                <LectureNavigator onSeek={handleSeek} blueprint={lectureBlueprint} />
              </div>
            </Panel>

            <PanelResizeHandle className="relative flex h-2 w-full items-center justify-center bg-transparent hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-center rounded-sm bg-border px-2 py-0.5">
                <div className="h-1 w-8 rounded-full bg-muted-foreground/20" />
              </div>
            </PanelResizeHandle>

            <Panel defaultSize={60} minSize={20}>
              <div className="h-full overflow-hidden">
                <ProfessorChat onSeek={handleSeek} blueprint={lectureBlueprint} />
              </div>
            </Panel>
          </PanelGroup>
        </Panel>
      </PanelGroup>
    </motion.div>
  )
}
