"use client"

import { forwardRef } from "react"
import ReactPlayer from "react-player/youtube"

interface VideoPlayerProps {
  url: string
}

export const VideoPlayer = forwardRef<ReactPlayer, VideoPlayerProps>(
  function VideoPlayer({ url }, ref) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-card">
        <ReactPlayer
          ref={ref}
          url={url}
          width="100%"
          height="100%"
          controls
          config={{
            youtube: {
              playerVars: { showinfo: 1 },
            },
          }}
        />
      </div>
    )
  }
)
