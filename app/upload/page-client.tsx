"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { ArrowLeft, Video } from "lucide-react"
import { VideoUpload } from "@/components/video-upload"
import { VideoList } from "@/components/video-list"
import { getVideos, type Video as VideoType } from "./actions"

interface UploadPageClientProps {
  initialVideos: VideoType[]
  publicUrlBase: string
}

export function UploadPageClient({ initialVideos, publicUrlBase }: UploadPageClientProps) {
  const [videos, setVideos] = useState<VideoType[]>(initialVideos)

  const handleUploadSuccess = useCallback(async () => {
    const { videos: updatedVideos } = await getVideos()
    setVideos(updatedVideos)
  }, [])

  const getPublicUrl = useCallback(
    (filePath: string) => {
      return `${publicUrlBase}${filePath}`
    },
    [publicUrlBase]
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Retour</span>
            </Link>
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <Video className="w-4 h-4 text-accent-foreground" />
              </div>
              <span className="font-semibold text-foreground">Lumora</span>
            </Link>
            <div className="w-16" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-foreground">Télécharger une vidéo</h1>
          <p className="text-muted-foreground mt-2">
            Importez votre vidéo et laissez notre IA la transformer
          </p>
        </div>

        {/* Upload Section */}
        <section className="mb-10">
          <VideoUpload onUploadSuccess={handleUploadSuccess} />
        </section>

        {/* Video List Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Vos vidéos</h2>
            <span className="text-sm text-muted-foreground">
              {videos.length} vidéo{videos.length !== 1 ? "s" : ""}
            </span>
          </div>
          <VideoList videos={videos} getPublicUrl={getPublicUrl} />
        </section>
      </main>
    </div>
  )
}
