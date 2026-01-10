'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, CheckCircle2 } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'

// 1. Data Structure - "Verified Work Orders"
const REVIEWS = [
  { id: 1, name: "Marcus T.", service: "Smart Home", text: "Professional and arrived exactly on time. The tech knew more about my Nest system than the manual did!", rating: 5 },
  { id: 2, name: "Sarah L.", service: "Plumbing", text: "Fixed a burst pipe at 2 AM. Genuine lifesaver. Cleaned up everything before leaving. Highly recommend.", rating: 5 },
  { id: 3, name: "David K.", service: "Maintenance", text: "The industrial standard is real. Sturdy work, no shortcuts. My go-to for all my rental properties.", rating: 5 },
  { id: 4, name: "Elena R.", service: "Electrical", text: "Rewired my entire kitchen. The conduit work is a work of art. Neat, labeled, and perfectly safe.", rating: 5 },
  { id: 5, name: "James W.", service: "Carpentry", text: "Custom shelving installed in my garage. It's built like a tank. Professional grade craftsmanship.", rating: 5 },
]

// 2. Marquee Track Molecule
const MarqueeTrack = ({ items, reverse = false }: { items: typeof REVIEWS, reverse?: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="flex overflow-hidden select-none gap-6 py-4 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        initial={{ x: reverse ? "-50%" : "0%" }}
        animate={{ x: reverse ? "0%" : "-50%" }}
        transition={{ 
            duration: 40, // Slower speed for better readability
            repeat: Infinity, 
            ease: "linear",
            paused: isHovered // This pauses the CSS transition on hover
        }}
        className="flex flex-nowrap gap-6 min-w-full"
      >
        {/* Duplicate items for seamless loop */}
        {[...items, ...items].map((review, idx) => (
          <div 
            key={idx} 
            className="w-[380px] flex-shrink-0 bg-white dark:bg-secondary-800 p-8 rounded-handy border-2 border-secondary-100 dark:border-white/5 shadow-industrial group hover:border-brand-400 transition-all duration-500"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-400 text-brand-400" />
                ))}
              </div>
              <span className="text-[10px] font-mono font-bold text-secondary-500 dark:text-brand-400 bg-secondary-50 dark:bg-secondary-900/50 px-2 py-1 rounded border border-secondary-100 dark:border-brand-400/20">
                SRV-ID: {review.service.toUpperCase()}
              </span>
            </div>
            
            <p className="text-secondary-700 dark:text-secondary-300 text-base leading-relaxed mb-8 group-hover:text-secondary-900 dark:group-hover:text-white transition-colors">
              "{review.text}"
            </p>

            <div className="flex items-center gap-4 pt-6 border-t border-secondary-100 dark:border-white/10">
              <div className="w-10 h-10 rounded-full bg-brand-400 flex items-center justify-center font-black text-secondary-900 text-sm shadow-md">
                {review.name[0]}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-black text-secondary-900 dark:text-white uppercase tracking-tight">
                    {review.name}
                  </span>
                  <CheckCircle2 size={14} className="text-brand-500" />
                </div>
                <span className="text-[10px] text-secondary-400 dark:text-secondary-500 uppercase font-black tracking-widest">
                  Verified Completion
                </span>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

// 3. Main Organism
export default function TestimonialMarqueeOrganism() {
  return (
    <section className="py-24 bg-surface-off dark:bg-secondary-900 transition-colors duration-500 overflow-hidden">
      <div className="container mx-auto px-4 mb-16">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <HeadingAtom 
                variant="section" 
                title="Battle-Tested Reliability" 
                highlight="WHAT OUR CLIENTS SAY" 
                align="center"
            />
            <p className="mt-4 text-secondary-500 dark:text-secondary-400 font-medium">
                Real feedback from local homeowners who trust our industrial-grade service standards.
            </p>
        </div>
      </div>

      {/* The Two-Way Marquee System */}
      <div className="flex flex-col gap-2">
        <MarqueeTrack items={REVIEWS} />
        <MarqueeTrack items={REVIEWS} reverse={true} />
      </div>

      {/* Industrial Proof Badge */}
      <div className="container mx-auto px-4 mt-20">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto flex items-center justify-around py-6 px-10 bg-white dark:bg-secondary-800 rounded-handy border-2 border-brand-400/30 shadow-2xl relative overflow-hidden"
        >
            {/* Background Texture Element */}
            <div className="absolute top-0 right-0 p-2 opacity-5">
                <CheckCircle2 size={100} />
            </div>

            <div className="text-center">
                <div className="text-3xl font-black text-secondary-900 dark:text-white">4.9/5</div>
                <div className="text-[10px] font-black text-brand-500 uppercase tracking-tighter">Google Rating</div>
            </div>

            <div className="w-px h-12 bg-secondary-100 dark:bg-white/10" />

            <div className="text-center">
                <div className="text-3xl font-black text-secondary-900 dark:text-white">100%</div>
                <div className="text-[10px] font-black text-brand-500 uppercase tracking-tighter">Satisfaction</div>
            </div>

            <div className="w-px h-12 bg-secondary-100 dark:bg-white/10" />

            <div className="text-center">
                <div className="text-3xl font-black text-secondary-900 dark:text-white">1.2k</div>
                <div className="text-[10px] font-black text-brand-500 uppercase tracking-tighter">Projects Won</div>
            </div>
        </motion.div>
      </div>
    </section>
  )
}