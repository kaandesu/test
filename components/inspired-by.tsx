"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"

const carouselImages = [
  { src: "/experience-lab.jpg", alt: "Research laboratory" },
  { src: "/experience-stanford.jpg", alt: "Stanford University campus" },
  { src: "/experience-lab2.jpg", alt: "Lab equipment and workspace" },
  { src: "/experience-barca.jpg", alt: "Barca Academy training" },
]

export function InspiredBy() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" })

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay },
  })

  // Duplicate images for seamless infinite loop
  const allImages = [...carouselImages, ...carouselImages]

  return (
    <>
      {/* Gradient transition from yellow to black */}
      <div
        className="h-40 md:h-56"
        style={{ background: "linear-gradient(to bottom, #E4FE00, #000000)" }}
      />

      <section
        ref={sectionRef}
        className="pt-24 md:pt-32 pb-10 md:pb-14 bg-black"
      >
        <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-20">
          <motion.p
            className="text-xs font-mono tracking-widest uppercase text-white/40 mb-8"
            {...fadeUp(0.05)}
          >
            The Story
          </motion.p>

          <motion.h2
            className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-white font-sans text-balance mb-10 max-w-4xl leading-tight"
            {...fadeUp(0.1)}
          >
            Bekalo is inspired by experience in sport science, football, and university research.
          </motion.h2>

          <motion.p
            className="text-base md:text-lg leading-relaxed text-white/50 font-sans max-w-2xl mb-16"
            {...fadeUp(0.15)}
          >
            Years spent between the pitch, the lab, and the locker room shaped a belief: that the most important signals in performance are the ones we cannot see.
          </motion.p>

          <motion.p
            className="text-xs font-mono tracking-widest uppercase text-white/30 mb-8"
            {...fadeUp(0.2)}
          >
            Shaped by my experience
          </motion.p>
        </div>

        {/* Infinite scrolling carousel */}
        <motion.div
          className="w-full overflow-hidden"
          {...fadeUp(0.25)}
        >
          <div className="flex animate-carousel gap-4">
            {allImages.map((img, i) => (
              <div
                key={`${img.alt}-${i}`}
                className="flex-shrink-0 w-56 md:w-72 h-40 md:h-48 rounded-2xl overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom divider */}
        <motion.div className="w-full h-px bg-white/10 mt-10 md:mt-12 max-w-5xl mx-auto" {...fadeUp(0.3)} />
      </section>
    </>
  )
}
