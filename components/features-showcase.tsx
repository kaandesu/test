"use client"

import { useRef, useState, useEffect, useCallback } from "react"

const features = [
  {
    title: "Non-invasive biological sensing",
    description:
      "Continuous sampling of sweat biomarkers to explore systemic stress responses without blood tests or disruption to training.",
    image: "/bekalo-sensor.jpg",
  },
  {
    title: "Internal load, not just external load",
    description:
      "Biological signals provide insight into how each athlete is responding to training, beyond GPS distance, speed, or volume.",
    image: "/cortisol.png",
  },
  {
    title: "Stress and recovery dynamics",
    description:
      "Focus on identifying changes in physiological stress states across training cycles, recovery phases, and congested schedules.",
    image: "/stress-recovery.png",
  },
  {
    title: "Designed to integrate with existing workflows",
    description:
      "The approach is built to complement current performance systems and data platforms already used by professional staff.",
    image: "/analytics-booth.jpg",
  },
]

export function FeaturesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleScroll = useCallback(() => {
    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const viewportHeight = window.innerHeight

    // How far the top of the container has scrolled past the top of the viewport
    const scrolledPast = -rect.top

    if (scrolledPast < 0) {
      setActiveIndex(0)
      return
    }

    // Each feature gets exactly one viewport height of scroll
    const index = Math.min(
      features.length - 1,
      Math.floor(scrolledPast / viewportHeight)
    )

    setActiveIndex(index)
  }, [])

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  return (
    <section
      ref={containerRef}
      className="bg-black relative"
      style={{ height: `${(features.length + 1) * 100}vh` }}
    >
      <div className="sticky top-0 h-screen flex items-center">
        <div className="container mx-auto px-6 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_1fr_auto] items-center gap-8">
          {/* Left content - all items stacked, only active one visible */}
          <div className="flex items-stretch relative min-h-64">
            <div className="w-px bg-white/80 shrink-0" />
            <div className="relative w-full">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="pl-10 transition-all duration-300 ease-out"
                  style={{
                    opacity: index === activeIndex ? 1 : 0,
                    transform: `translateY(${index === activeIndex ? 0 : index > activeIndex ? 20 : -20}px)`,
                    position: index === 0 ? "relative" : "absolute",
                    top: index === 0 ? undefined : 0,
                    left: index === 0 ? undefined : 0,
                    right: index === 0 ? undefined : 0,
                    pointerEvents: index === activeIndex ? "auto" : "none",
                  }}
                >
                  <h2 className="text-4xl md:text-6xl font-light text-white mb-8 tracking-tight font-sans text-balance">
                    {feature.title}
                  </h2>
                  <p className="text-base md:text-lg leading-relaxed text-white/70 max-w-md font-sans">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Center - image (shows for features that have one) */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-72 lg:w-96 aspect-video rounded-xl overflow-hidden">
              {features.map((feature, index) => (
                feature.image && (
                  <div
                    key={index}
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{ opacity: index === activeIndex ? 1 : 0 }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )
              ))}
            </div>
          </div>

          {/* Right - progress indicators */}
          <div className="flex flex-col gap-3">
            {features.map((_, index) => (
              <div
                key={index}
                className="h-8 w-px transition-colors duration-300"
                style={{
                  backgroundColor:
                    index === activeIndex
                      ? "rgba(255,255,255,1)"
                      : "rgba(255,255,255,0.2)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
