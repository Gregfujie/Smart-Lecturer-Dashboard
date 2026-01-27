"use client"

import { GraduationCap, Loader2, Play, TestTube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface HeaderProps {
  url: string
  setUrl: (url: string) => void
  onProcess: () => void
  isLoading: boolean
  onTest?: () => void
}

export function Header({ url, setUrl, onProcess, isLoading, onTest }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Smart Lecturer</span>
        </div>

        <div className="flex flex-1 items-center justify-center gap-3 px-8 max-w-2xl mx-auto">
          <Input
            type="url"
            placeholder="Paste YouTube URL here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 bg-secondary/50 border-border"
            disabled={isLoading}
          />
          <Button
            onClick={onProcess}
            disabled={isLoading || !url.trim()}
            className="gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Process Video
              </>
            )}
          </Button>
          {onTest && (
             <Button
                variant="outline"
                size="icon"
                onClick={onTest}
                disabled={isLoading}
                title="Test with Mock Data"
             >
                <TestTube className="h-4 w-4" />
             </Button>
          )}
        </div>

        <div className="w-[180px]" />
      </div>
    </header>
  )
}
