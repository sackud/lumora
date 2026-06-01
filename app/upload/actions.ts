"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export type Video = {
  id: string
  file_name: string
  file_path: string
  file_size: number | null
  mime_type: string | null
  created_at: string
}

// Server action to save video metadata after client-side upload
export async function saveVideoMetadata(data: {
  fileName: string
  filePath: string
  fileSize: number
  mimeType: string
}) {
  const supabase = await createClient()

  // Insert record into database with status field
  const { data: videoData, error: dbError } = await supabase
    .from("videos")
    .insert({
      file_name: data.fileName,
      file_path: data.filePath,
      file_size: data.fileSize,
      mime_type: data.mimeType,
      status: "processing",
    })
    .select("id, file_name")
    .single()

  if (dbError) {
    console.error("Database insert error:", dbError)
    return { error: "Échec de l'enregistrement des métadonnées." }
  }

  revalidatePath("/upload")
  return { success: true, video_id: videoData.id, file_name: videoData.file_name }
}

export async function getVideos(): Promise<{ videos: Video[]; error: string | null }> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("videos")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching videos:", error)
    return { videos: [], error: "Échec du chargement des vidéos." }
  }

  return { videos: data || [], error: null }
}

export async function getVideoUrl(filePath: string): Promise<string> {
  const supabase = await createClient()
  
  const { data } = supabase.storage.from("videos").getPublicUrl(filePath)
  
  return data.publicUrl
}
