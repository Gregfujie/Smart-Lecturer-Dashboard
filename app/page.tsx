"use client"

import React from "react"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Header } from "@/components/smart-lecturer/header"
import { LoadingState } from "@/components/smart-lecturer/loading-state"
import { Dashboard } from "@/components/smart-lecturer/dashboard"
import { GraduationCap, Play, BookOpen, MessageSquare } from "lucide-react"

type AppState = "initial" | "loading" | "active"

export default function SmartLecturerPage() {
  const [appState, setAppState] = useState<AppState>("initial")
  const [videoUrl, setVideoUrl] = useState(
    "https://www.youtube.com/watch?v=aircAruvnKk"
  )

  const handleProcessVideo = () => {
    if (!videoUrl.trim()) return
    setAppState("loading")

    // Simulate 2-second processing time
    setTimeout(() => {
      setAppState("active")
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        url={videoUrl}
        setUrl={setVideoUrl}
        onProcess={handleProcessVideo}
        isLoading={appState === "loading"}
      />

      <AnimatePresence mode="wait">
        {appState === "initial" && (
          <motion.div
            key="initial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center h-[calc(100vh-4rem)] gap-8 px-6"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20"
            >
              <GraduationCap className="h-10 w-10 text-primary" />
            </motion.div>

            <div className="text-center max-w-2xl">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-4xl font-bold tracking-tight mb-4 text-balance"
              >
                Transform Any Lecture Into an
                <span className="text-primary"> Interactive Learning Experience</span>
              </motion.h1>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-lg text-muted-foreground text-pretty"
              >
                Paste a YouTube lecture URL above to generate a structured blueprint,
                interactive flashcards, knowledge maps, and chat with an AI professor.
              </motion.p>
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 max-w-3xl w-full"
            >
              <FeatureCard
                icon={<Play className="h-5 w-5" />}
                title="Video Analysis"
                description="AI-powered lecture breakdown with timestamps"
              />
              <FeatureCard
                icon={<BookOpen className="h-5 w-5" />}
                title="Study Tools"
                description="Flashcards and knowledge maps generated instantly"
              />
              <FeatureCard
                icon={<MessageSquare className="h-5 w-5" />}
                title="AI Professor"
                description="Ask questions and get cited answers"
              />
            </motion.div>
          </motion.div>
        )}

        {appState === "loading" && (
          <motion.div key="loading">
            <LoadingState />
          </motion.div>
        )}

        {appState === "active" && (
          <motion.div key="active">
            <Dashboard videoUrl={videoUrl} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-3">
        {icon}
      </div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
