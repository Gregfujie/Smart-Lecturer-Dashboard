"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Layers, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { flashcardsData } from "@/lib/mock-data"

interface StudySnapsProps {
  isVisible: boolean
  onGenerate: () => void
}

export function StudySnaps({ isVisible, onGenerate }: StudySnapsProps) {
  const [currentCard, setCurrentCard] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)

  const nextCard = () => {
    setIsFlipped(false)
    setCurrentCard((prev) => (prev + 1) % flashcardsData.length)
  }

  const prevCard = () => {
    setIsFlipped(false)
    setCurrentCard((prev) => (prev - 1 + flashcardsData.length) % flashcardsData.length)
  }

  if (!isVisible) {
    return (
      <Card className="p-6 border-border bg-card">
        <div className="flex flex-col items-center justify-center gap-4 py-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Layers className="h-6 w-6 text-primary" />
          </div>
          <div className="text-center">
            <h3 className="font-semibold mb-1">Study Snaps</h3>
            <p className="text-sm text-muted-foreground">
              Generate flashcards from the lecture content
            </p>
          </div>
          <Button onClick={onGenerate} className="gap-2">
            <Layers className="h-4 w-4" />
            Generate Study Snaps
          </Button>
        </div>
      </Card>
    )
  }

  const card = flashcardsData[currentCard]

  return (
    <Card className="p-6 border-border bg-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-sm">Study Snaps</h3>
        </div>
        <span className="text-xs text-muted-foreground">
          {currentCard + 1} / {flashcardsData.length}
        </span>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div
          className="relative w-full h-48 cursor-pointer perspective-1000"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentCard}-${isFlipped}`}
              initial={{ rotateY: isFlipped ? -180 : 0, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: isFlipped ? 0 : 180, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center justify-center rounded-lg bg-secondary border border-border"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div
                className="text-center p-6"
                dangerouslySetInnerHTML={{
                  __html: isFlipped ? card.backHTML : card.frontHTML,
                }}
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute bottom-2 right-2">
            <RotateCcw className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        <p className="text-xs text-muted-foreground">Click to flip</p>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={prevCard}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={nextCard}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
