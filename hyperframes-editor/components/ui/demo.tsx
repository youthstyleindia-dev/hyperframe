"use client"

import React from "react"
import { HandWrittenTitle } from "./hand-writing-text"
import { motion } from "framer-motion"

export default function CinematicDemo() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-8 space-y-32 overflow-hidden selection:bg-[#00A3FF] selection:text-white">
      
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-[60%] h-[60%] bg-[#00A3FF]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-1/4 w-[60%] h-[60%] bg-[#FF3030]/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-4xl text-center space-y-16">
        
        {/* Hook Moment */}
        <section className="space-y-6">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 1 }}
            className="text-muted-foreground uppercase tracking-[0.3em] text-sm font-medium"
          >
            Phase 01 — The Provocation
          </motion.p>
          <div className="text-6xl md:text-8xl font-bold tracking-tight text-white leading-tight">
            Your AI content looks <br />
            <HandWrittenTitle 
              strokeColor="#FF3030" 
              className="mt-4"
              animateSpeed={0.8}
            >
              ROBOTIC.
            </HandWrittenTitle>
          </div>
        </section>

        {/* Diagnosis Beat */}
        <section className="pt-24 space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-3xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#00A3FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <h2 className="text-3xl md:text-5xl font-semibold text-white/90">
              The problem is not the AI, <br />
              <span className="text-white">it is </span>
              <HandWrittenTitle 
                strokeColor="#FFFFFF" 
                strokeWidth={3}
                animateSpeed={1.2}
                textRevealDelay={0.8}
              >
                YOU.
              </HandWrittenTitle>
            </h2>
          </motion.div>
        </section>

        {/* The Solution Reveal */}
        <section className="pt-24 space-y-8">
          <div className="text-4xl md:text-6xl font-bold text-white leading-relaxed">
            Because you are missing <br />
            <HandWrittenTitle 
              strokeColor="#00A3FF" 
              className="px-2"
              textRevealDelay={0.4}
            >
              YOUR VOICE.
            </HandWrittenTitle>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 px-8 py-4 bg-white text-black font-bold rounded-full text-lg shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.3)] transition-all duration-300"
          >
            FIX YOUR CONTENT
          </motion.button>
        </section>

      </div>

      {/* Persistent Cinematic Grain */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.08] mix-blend-overlay z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  )
}
