"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const isInView = useInView(footerRef, { once: true, margin: "-10%" })

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.5, delay },
  })

  return (
    <footer ref={footerRef} className="bg-black px-6 md:px-12 lg:px-20 pt-24 pb-10">
      {/* Top divider */}
      <motion.div className="w-full h-px bg-white/10 mb-16" {...fadeUp(0)} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
        {/* Brand */}
        <motion.div {...fadeUp(0.05)}>
          <h3 className="text-2xl font-semibold text-white font-sans tracking-tight mb-4">
            BEKALO®
          </h3>
          <p className="text-sm leading-relaxed text-white/50 font-sans max-w-xs">
            From sweat to team insights. Biological sensing for professional sport performance.
          </p>
        </motion.div>

        {/* Navigation */}
        <motion.div {...fadeUp(0.1)}>
          <p className="text-xs font-mono tracking-widest uppercase text-white/30 mb-6">
            Navigation
          </p>
          <ul className="flex flex-col gap-3">
            {["Product", "Science", "Schedule a Demo"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-sm text-white/70 hover:text-white transition-colors font-sans"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div {...fadeUp(0.15)}>
          <p className="text-xs font-mono tracking-widest uppercase text-white/30 mb-6">
            Connect
          </p>
          <ul className="flex flex-col gap-3">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/elhadjiousmane22/" },
              { label: "Instagram", href: "#" },
              { label: "bekalo.it@gmail.com", href: "mailto:bekalo.it@gmail.com" },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-sm text-white/70 hover:text-white transition-colors font-sans"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <motion.div
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-8 border-t border-white/10"
        {...fadeUp(0.2)}
      >
        <p className="text-xs text-white/30 font-mono">
          © {new Date().getFullYear()} Bekalo. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors font-mono">
            Privacy Policy
          </a>
          <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors font-mono">
            Terms of Service
          </a>
        </div>
      </motion.div>
    </footer>
  )
}
