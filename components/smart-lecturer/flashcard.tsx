"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw } from "lucide-react"

interface FlashcardProps {
  question: string
  answer: string
}

export function Flashcard({ question, answer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className="relative w-full h-48 cursor-pointer perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${isFlipped}`}
          initial={{ rotateY: isFlipped ? -180 : 0, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: isFlipped ? 0 : 180, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center rounded-lg bg-secondary border border-border p-6 text-center shadow-sm"
          style={{ backfaceVisibility: "hidden" }}
        >
          {isFlipped ? (
             <p className="text-sm md:text-base leading-relaxed">{answer}</p>
          ) : (
             <h3 className="text-xl font-semibold">{question}</h3>
          )}
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-2 right-2">
        <RotateCcw className="h-4 w-4 text-muted-foreground" />
      </div>
    </div>
  )
}
