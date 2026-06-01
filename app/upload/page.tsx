import { Suspense } from "react"
import { getVideos } from "./actions"
import { UploadPageClient } from "./page-client"
import { createClient } from "@/lib/supabase/server"

export const metadata = {
  title: "Télécharger une vidéo - Lumora",
  description: "Téléchargez vos vidéos pour les transformer avec l'IA",
}

async function getPublicUrlBase() {
  const supabase = await createClient()
  const { data } = supabase.storage.from("videos").getPublicUrl("")
  return data.publicUrl
}

export default async function UploadPage() {
  const [{ videos }, publicUrlBase] = await Promise.all([
    getVideos(),
    getPublicUrlBase(),
  ])

  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <UploadPageClient initialVideos={videos} publicUrlBase={publicUrlBase} />
    </Suspense>
  )
}
