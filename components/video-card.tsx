import Image from "next/image"
import { cn } from "@/lib/utils"

interface Project {
  id: number
  title: string
  category: string
  year: string
  thumbnail: string
}

interface VideoCardProps {
  project: Project
  priority?: boolean
}

export function VideoCard({ project, priority = false }: VideoCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-[2.5rem] overflow-hidden",
        "h-[60vh] md:h-[70vh] lg:h-[600px] flex-1 min-w-0",
      )}
    >
      <Image
        src={project.thumbnail || "/placeholder.svg"}
        alt={project.title}
        fill
        priority={priority}
        className="object-cover grayscale brightness-90"
      />
    </div>
  )
}
