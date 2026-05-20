"use client"

import { useEffect, useRef, useState } from "react"

export function ScrollTextSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      
      // Calculate how far the section has scrolled into view
      // Start animation when section top enters viewport bottom
      // End when section is fully visible
      const startOffset = windowHeight
      const endOffset = windowHeight * 0.3
      
      const progress = 1 - (rect.top - endOffset) / (startOffset - endOffset)
      const clampedProgress = Math.max(0, Math.min(1, progress))
      
      setScrollProgress(clampedProgress)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // The white section slides up from below
  const translateY = (1 - scrollProgress) * 100

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* Spacer */}
      <div className="h-[20vh] bg-black" />
      
      {/* Sliding white content section */}
      <div 
        className="relative bg-white"
        style={{
          transform: `translateY(${translateY}px)`,
          transition: "transform 0.1s ease-out",
        }}
      >
        <div className="min-h-screen flex items-center justify-center px-6 py-32">
          <div className="max-w-3xl">
            <p className="text-lg md:text-xl leading-relaxed text-black mb-8 font-serif">
              We measure what current performance systems cannot see. While GPS, heart rate, and workload describe how much an athlete works, they do not capture how the body is responding to stress outside the field.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-black mb-8 font-serif">
              By analyzing biological signals such as sweat, we aim to build an objective metric of systemic stress and recovery, designed to support real decisions made by performance staff.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-black font-serif">
              Our goal is not to replace existing tools, but to complement them with physiological insight that emerges before performance drops or{" "}
              <span className="underline decoration-1 underline-offset-4">injuries occur</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
