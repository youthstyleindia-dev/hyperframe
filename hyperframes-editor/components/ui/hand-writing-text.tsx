"use client"

import React, { useEffect, useMemo, useRef } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import { cn } from "@/lib/utils"

interface HandWrittenTitleProps {
  children: React.ReactNode
  className?: string
  strokeColor?: string
  strokeWidth?: number
  animateSpeed?: number
  textRevealDelay?: number
  glowEffect?: boolean
  parallax?: boolean
  motionIntensity?: number
  grainOpacity?: number
  blurAmount?: number
}

export const HandWrittenTitle = ({
  children,
  className,
  strokeColor = "#00A3FF",
  strokeWidth = 4,
  animateSpeed = 1,
  textRevealDelay = 0.4,
  glowEffect = true,
  parallax = true,
  motionIntensity = 12,
  grainOpacity = 0.12,
  blurAmount = 4,
}: HandWrittenTitleProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.5 })
  const controls = useAnimation()

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [isInView, controls])

  // Organic, slightly imperfect path data
  const pathD = useMemo(() => {
    // A slightly "wobbly" line that feels human
    return "M10 18C45 16.5 85 19.5 130 18C185 16 235 20.5 290 18.5"
  }, [])

  return (
    <div 
      ref={containerRef}
      className={cn(
        "relative inline-block group select-none", 
        className
      )}
      style={{
        perspective: "1000px",
      }}
    >
      {/* Cinematic Text Layer */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20, scale: 0.95, filter: "blur(10px)" },
          visible: { 
            opacity: 1, 
            y: 0, 
            scale: 1,
            filter: "blur(0px)",
            transition: {
              delay: textRevealDelay,
              duration: 0.9 / animateSpeed,
              ease: [0.22, 1, 0.36, 1]
            }
          }
        }}
        initial="hidden"
        animate={controls}
        className="relative z-20 block overflow-visible"
      >
        <span className={cn(
          "relative inline-block bg-gradient-to-b from-white via-white to-white/70 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]",
          "after:content-[attr(data-text)] after:absolute after:inset-0 after:-z-10 after:blur-xl after:opacity-30 after:bg-white"
        )}
        data-text={children?.toString()}
        >
          {children}

          
          {/* Subtle Parallax Drift */}
          {parallax && (
            <motion.div 
              className="absolute inset-0 -z-10 bg-white/5 blur-xl rounded-full"
              animate={{
                x: [0, motionIntensity, -motionIntensity, 0],
                y: [0, -motionIntensity, motionIntensity, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          )}
        </span>
      </motion.div>

      {/* Handwritten Stroke System */}
      <svg
        className="absolute -bottom-3 left-0 w-full overflow-visible pointer-events-none z-10"
        viewBox="0 0 300 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Cinematic Grain/Noise Texture Layer */}
        <filter id="handwritten-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>

        {/* Outer Atmospheric Glow */}
        {glowEffect && (
          <motion.path
            d={pathD}
            stroke={strokeColor}
            strokeWidth={strokeWidth * 2.5}
            strokeLinecap="round"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: { 
                pathLength: 1.05, 
                opacity: 0.15,
                transition: {
                  duration: 2 / animateSpeed,
                  ease: "easeInOut"
                }
              }
            }}
            initial="hidden"
            animate={controls}
            style={{ filter: `blur(${blurAmount * 2}px)` }}
          />
        )}

        {/* Primary Glow Component */}
        {glowEffect && (
          <motion.path
            d={pathD}
            stroke={strokeColor}
            strokeWidth={strokeWidth * 1.5}
            strokeLinecap="round"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: { 
                pathLength: 1, 
                opacity: 0.4,
                transition: {
                  duration: 1.5 / animateSpeed,
                  ease: [0.45, 0.05, 0.55, 0.95],
                }
              }
            }}
            initial="hidden"
            animate={controls}
            style={{ filter: `blur(${blurAmount}px)` }}
          />
        )}

        {/* Main Hand-drawn Stroke */}
        <motion.path
          d={pathD}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: { 
              pathLength: 1, 
              opacity: 1,
              transition: {
                duration: 1.2 / animateSpeed,
                ease: [0.65, 0, 0.35, 1], // Custom cinematic bezier
              }
            }
          }}
          initial="hidden"
          animate={controls}
        />

        {/* Organic Overshoot Layer (imperfection) */}
        <motion.path
          d="M290 18.5C293 18.2 296 19.5 298 18.8"
          stroke={strokeColor}
          strokeWidth={strokeWidth * 0.8}
          strokeLinecap="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: { 
              pathLength: 1, 
              opacity: 0.8,
              transition: {
                delay: 1.1 / animateSpeed,
                duration: 0.3,
                ease: "easeOut"
              }
            }
          }}
          initial="hidden"
          animate={controls}
        />
      </svg>

      {/* Persistent Film Grain Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-[30]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
