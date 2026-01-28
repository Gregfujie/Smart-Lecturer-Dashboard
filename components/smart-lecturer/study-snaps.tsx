"use client"

import { useState } from "react"
import { Layers, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Flashcard } from "./flashcard"
import { Flashcard as FlashcardType } from "@/lib/schemas"

interface StudySnapsProps {
  isVisible: boolean
  onGenerate: () => void
  flashcards?: FlashcardType[]
}

export function StudySnaps({ isVisible, onGenerate, flashcards = [] }: StudySnapsProps) {
  const [currentCard, setCurrentCard] = useState(0)

  const nextCard = () => {
    if (flashcards.length === 0) return
    setCurrentCard((prev) => (prev + 1) % flashcards.length)
  }

  const prevCard = () => {
    if (flashcards.length === 0) return
    setCurrentCard((prev) => (prev - 1 + flashcards.length) % flashcards.length)
  }

  if (!isVisible && flashcards.length === 0) {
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
  
  // If visible but no flashcards yet (loading or processed but waiting)
  // But actually the generation happens via API now.
  // The 'isVisible' logic in dashboard.tsx was controlled by `showFlashcards`.
  // If we have data, we should probably just show it. 
  // But let's keep the existing logic: only show if `isVisible` is true OR just rely on having data?
  // The original Dashboard passed `isVisible={showFlashcards}` and `onGenerate={() => setShowFlashcards(true)}`.
  // If the API returns flashcards immediately, maybe we should just show them?
  // But let's stick to the current UI behavior: user clicks "Generate" (or maybe it's just a placeholder state).
  // Actually, since we now get flashcards from the API, we can assume if `flashcards` are present, we show them.
  // But let's respect the `isVisible` prop for now, OR better, check if flashcards exist.
  
  if (flashcards.length === 0) {
      return (
        <Card className="p-6 border-border bg-card">
            <div className="flex flex-col items-center justify-center gap-4 py-8">
            <p className="text-sm text-muted-foreground">No flashcards generated yet.</p>
             {/* Fallback or empty state */}
            </div>
        </Card>
      )
  }

  const card = flashcards[currentCard]

  return (
    <Card className="p-6 border-border bg-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-sm">Study Snaps</h3>
        </div>
        <span className="text-xs text-muted-foreground">
          {currentCard + 1} / {flashcards.length}
        </span>
      </div>

      <div className="flex flex-col items-center gap-4">
        {/* Key prop ensures component remounts/resets on card change if needed, but for flip we handle state in Flashcard */}
        {/* Actually, if we swap cards, we want the new card to be unflipped. 
            The Flashcard component handles its own flip state. 
            If we render the same Flashcard component instance, its state persists.
            We should key it by card ID to reset state.
        */}
        <Flashcard 
            key={card.id} 
            question={card.question} 
            answer={card.answer} 
        />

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
