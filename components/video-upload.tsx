"use client"

import { useState, useCallback } from "react"
import { Upload, X, FileVideo, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { saveVideoMetadata } from "@/app/upload/actions"
import { createClient } from "@/lib/supabase/client"

interface VideoUploadProps {
  onUploadSuccess: () => void
}

export function VideoUpload({ onUploadSuccess }: VideoUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && droppedFile.type.startsWith("video/")) {
      setFile(droppedFile)
      setMessage(null)
    } else {
      setMessage({ type: "error", text: "Veuillez sélectionner un fichier vidéo." })
    }
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setMessage(null)
    }
  }, [])

  const handleUpload = async () => {
    if (!file) return

    setIsUploading(true)
    setMessage(null)

    // Validate file type
    const allowedTypes = ["video/mp4", "video/webm", "video/quicktime", "video/x-msvideo"]
    if (!allowedTypes.includes(file.type)) {
      setMessage({ type: "error", text: "Type de fichier non supporté. Utilisez MP4, WebM, MOV ou AVI." })
      setIsUploading(false)
      return
    }

    // Validate file size (100MB max)
    if (file.size > 104857600) {
      setMessage({ type: "error", text: "Le fichier est trop volumineux. Maximum 100MB." })
      setIsUploading(false)
      return
    }

    try {
      const supabase = createClient()

      // Generate unique file path
      const fileExt = file.name.split(".").pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
      const filePath = `uploads/${fileName}`

      // Upload directly to Supabase Storage from client
      const { error: uploadError } = await supabase.storage
        .from("videos")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
        })

      if (uploadError) {
        console.error("Storage upload error:", uploadError)
        setMessage({ type: "error", text: "Échec du téléchargement du fichier." })
        setIsUploading(false)
        return
      }

      // Save metadata via server action
      const result = await saveVideoMetadata({
        fileName: file.name,
        filePath,
        fileSize: file.size,
        mimeType: file.type,
      })

      if (result.error) {
        // Clean up uploaded file if metadata save fails
        await supabase.storage.from("videos").remove([filePath])
        setMessage({ type: "error", text: result.error })
      } else {
        // Call n8n webhook after successful upload and metadata save
        try {
          await fetch("https://soudrk.app.n8n.cloud/webhook-test/7eedec5c-8ca1-4761-8025-e778764dbb29", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              file_name: result.file_name,
              file_path: filePath,
            }),
          })
        } catch (webhookError) {
          console.error("Webhook notification failed:", webhookError)
        }

        setMessage({ type: "success", text: "Vidéo téléchargée avec succès !" })
        setFile(null)
        onUploadSuccess()
      }
    } catch (error) {
      console.error("Upload error:", error)
      setMessage({ type: "error", text: "Une erreur est survenue lors du téléchargement." })
    }

    setIsUploading(false)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
          isDragging
            ? "border-accent bg-accent/10"
            : "border-border hover:border-accent/50 hover:bg-secondary/50"
        }`}
      >
        <input
          type="file"
          accept="video/mp4,video/webm,video/quicktime,video/x-msvideo"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center gap-3">
          <div className="p-4 rounded-full bg-accent/10">
            <Upload className="w-8 h-8 text-accent" />
          </div>
          <div>
            <p className="text-foreground font-medium">
              Glissez-déposez votre vidéo ici
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              ou cliquez pour parcourir
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            MP4, WebM, MOV, AVI - Max 100MB
          </p>
        </div>
      </div>

      {/* Selected File Preview */}
      {file && (
        <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 border border-border">
          <div className="p-2 rounded-lg bg-accent/10">
            <FileVideo className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
            <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setFile(null)
              setMessage(null)
            }}
            className="shrink-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Upload Button */}
      {file && (
        <Button
          onClick={handleUpload}
          disabled={isUploading}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Téléchargement en cours...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Télécharger la vidéo
            </>
          )}
        </Button>
      )}

      {/* Status Message */}
      {message && (
        <div
          className={`flex items-center gap-2 p-3 rounded-lg ${
            message.type === "success"
              ? "bg-green-500/10 text-green-400 border border-green-500/20"
              : "bg-destructive/10 text-destructive border border-destructive/20"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <p className="text-sm">{message.text}</p>
        </div>
      )}
    </div>
  )
}
