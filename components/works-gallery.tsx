import { VideoCard } from "./video-card"

const projects = [
  {
    id: 1,
    title: "FASHION STUDIO",
    category: "BRANDING",
    year: "2024",
    thumbnail: "/lesli-whitecotton.jpg",
  },
  {
    id: 2,
    title: "LITERS OF SWEAT",
    category: "OUNCES OF INSIGHT",
    year: "",
    thumbnail: "/immagine-racing.jpg",
  },
  {
    id: 3,
    title: "BEKALO SENSOR",
    category: "TECHNOLOGY",
    year: "2024",
    thumbnail: "/bekalo-sensor.jpg",
  },
  {
    id: 4,
    title: "STUDIO VALE",
    category: "MARKETING",
    year: "2024",
    thumbnail: "/pexels-soccer.jpg",
  },
  {
    id: 5,
    title: "AUTOMOTIVE",
    category: "COMMERCIAL",
    year: "2024",
    thumbnail: "/max-winkler.jpg",
  },
]

export function WorksGallery() {
  return (
    <div className="w-full px-4 md:px-6">
      <div className="flex gap-3 md:gap-4 items-stretch">
        {projects.map((project) => (
          <VideoCard
            key={project.id}
            project={project}
            priority={project.id === 3}
          />
        ))}
      </div>
    </div>
  )
}
