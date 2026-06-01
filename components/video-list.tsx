"use client"

import { FileVideo, Calendar, HardDrive } from "lucide-react"
import type { Video } from "@/app/upload/actions"

interface VideoListProps {
  videos: Video[]
  getPublicUrl: (filePath: string) => string
}

export function VideoList({ videos, getPublicUrl }: VideoListProps) {
  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return "—"
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (videos.length === 0) {
    return (
      <div className="text-center py-12 px-4">
        <div className="p-4 rounded-full bg-secondary/50 w-fit mx-auto mb-4">
          <FileVideo className="w-8 h-8 text-muted-foreground" />
        </div>
        <p className="text-muted-foreground">Aucune vidéo téléchargée</p>
        <p className="text-sm text-muted-foreground/70 mt-1">
          Téléchargez votre première vidéo ci-dessus
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {videos.map((video) => (
        <div
          key={video.id}
          className="group p-4 rounded-lg bg-secondary/30 border border-border hover:bg-secondary/50 transition-colors"
        >
          <div className="flex items-start gap-4">
            {/* Video Thumbnail / Preview */}
            <div className="shrink-0 w-32 h-20 rounded-lg overflow-hidden bg-background">
              <video
                src={getPublicUrl(video.file_path)}
                className="w-full h-full object-cover"
                preload="metadata"
                muted
                onMouseEnter={(e) => e.currentTarget.play()}
                onMouseLeave={(e) => {
                  e.currentTarget.pause()
                  e.currentTarget.currentTime = 0
                }}
              />
            </div>

            {/* Video Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-foreground truncate" title={video.file_name}>
                {video.file_name}
              </h3>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formatDate(video.created_at)}
                </span>
                <span className="flex items-center gap-1">
                  <HardDrive className="w-3 h-3" />
                  {formatFileSize(video.file_size)}
                </span>
                {video.mime_type && (
                  <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent text-xs">
                    {video.mime_type.split("/")[1].toUpperCase()}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
