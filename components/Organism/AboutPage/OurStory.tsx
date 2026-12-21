'use client'

import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { History, Target, Lightbulb } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'

export default function OurStoryOrganism() {
  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section className="py-24 bg-white dark:bg-secondary-900 transition-colors relative overflow-hidden">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #475569 1px, transparent 1px)', backgroundSize: '32px 32px' }} 
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* IMAGE SIDE WITH PARALLAX */}
          <motion.div 
            style={{ y: yParallax }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative z-10 rounded-handy overflow-hidden border-8 border-secondary-100 dark:border-secondary-800 shadow-industrial">
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070" 
                alt="HandyPro Original Workshop" 
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              />
              {/* Overlay HUD */}
              <div className="absolute bottom-4 left-4 bg-secondary-900/80 backdrop-blur-md p-4 border-l-4 border-brand-400">
                <p className="text-[10px] font-mono text-brand-400 uppercase tracking-widest">Archive Ref: 001-2011</p>
                <p className="text-white text-xs font-bold uppercase">Initial Deployment Site</p>
              </div>
            </div>
            
            {/* Decorative Geometry */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-brand-400/20 rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-400/10 rounded-full blur-3xl" />
          </motion.div>

          {/* CONTENT SIDE */}
          <div className="order-1 lg:order-2 space-y-8">
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            >
                <HeadingAtom 
                    variant="section" 
                    title="The Protocol Evolution" 
                    highlight="OUR STORY" 
                />
            </motion.div>

            <motion.div 
                className="space-y-6 text-secondary-600 dark:text-secondary-400 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                <p className="text-lg font-medium text-secondary-900 dark:text-white">
                  Alan Repair Service was born from a singular realization: Residential maintenance lacked the precision of industrial engineering.
                </p>
                
                <p>
                  In 2011, our founder Tsega a systems engineer by trade—witnessed a catastrophic structural failure caused by a "standard" handyman's shortcut. It was clear that the industry didn't need more "fixers"; it needed a **Protocol**.
                </p>

                <p>
                  We spent three years developing our internal **Execution Code**—a multi-point verification system that ensures every bolt, wire, and pipe meets global safety standards. Today, that protocol is the heartbeat of every job we deploy to.
                </p>
            </motion.div>

            {/* MILESTONE MINI-GRID */}
            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-secondary-100 dark:border-white/5">
                <div className="flex gap-4">
                    <div className="text-brand-500"><History size={24}/></div>
                    <div>
                        <h4 className="font-black text-secondary-900 dark:text-white uppercase text-xs">The Foundation</h4>
                        <p className="text-[10px] text-secondary-500 italic">2011: First Mobile Unit</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="text-brand-500"><Target size={24}/></div>
                    <div>
                        <h4 className="font-black text-secondary-900 dark:text-white uppercase text-xs">The Mission</h4>
                        <p className="text-[10px] text-secondary-500 italic">Zero-Recall Policy Established</p>
                    </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}