"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"

export function PilotCta() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" })

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay },
  })

  return (
    <>
      {/* Gradient transition from black to yellow */}
      <div className="h-40 md:h-56" style={{ background: "linear-gradient(to bottom, #000000, #E4FE00)" }} />
      <section
        ref={sectionRef}
        className="min-h-screen flex flex-col px-6 md:px-12 lg:px-20 py-20"
        style={{ backgroundColor: "#E4FE00" }}
      >
        {/* Main heading */}
        <motion.h2
          className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-black font-sans text-balance mb-20 max-w-4xl"
          {...fadeUp(0.15)}
        >
          SEE STRESS BEFORE IT STRIKES.
        </motion.h2>

        {/* Two columns */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 md:items-stretch">
          {/* For Performance Staff */}
          <motion.div className="flex flex-col justify-between" {...fadeUp(0.25)}>
            <div>
              <p className="text-sm font-mono tracking-widest uppercase text-black/50 mb-6">
                For Performance Staff
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-black/80 font-sans max-w-md">
                Ready to see the biological data behind your athletes&apos; stress?
                Schedule a demo to design a custom pilot for your team.
              </p>
            </div>
            <a
              href="https://cal.com/ousmane-fall-vf58zx/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm font-mono tracking-wider uppercase rounded-full bg-black text-[#E4FE00] hover:bg-black/85 transition-colors duration-300 self-start mt-10"
            >
              Schedule a demo
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </motion.div>

          {/* Divider on mobile */}
          <motion.div className="w-full h-px bg-black/20 md:hidden" {...fadeUp(0.3)} />

          {/* For Athletes */}
          <motion.div className="flex flex-col justify-between" {...fadeUp(0.35)}>
            <div>
              <p className="text-sm font-mono tracking-widest uppercase text-black/50 mb-6">
                For Athletes
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-black/80 font-sans max-w-md">
                Join our Ambassador Program and become a pioneer in biomarker-driven performance.
              </p>
            </div>
            <a
              href="https://cal.com/ousmane-fall-vf58zx/15min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm font-mono tracking-wider uppercase rounded-full border-2 border-black text-black hover:bg-black hover:text-[#E4FE00] transition-colors duration-300 self-start mt-10"
            >
              Apply to the program
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}
