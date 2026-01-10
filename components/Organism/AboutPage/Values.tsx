'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ShieldAlert, Target, PenTool, Cpu, HardHat } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'

const VALUES = [
  {
    title: "Structural Integrity",
    code: "VAL-01",
    desc: "We refuse to perform 'cosmetic' fixes on structural issues. If it's not safe, we don't sign off.",
    icon: ShieldAlert,
    tag: "NON-NEGOTIABLE"
  },
  {
    title: "Surgical Precision",
    code: "VAL-02",
    desc: "Our tolerance for error is measured in millimeters. We use digital diagnostics to ensure 100% accuracy.",
    icon: Target,
    tag: "ENGINEERING STANDARD"
  },
  {
    title: "Absolute Ownership",
    code: "VAL-03",
    desc: "Every technician is empowered to make the right call, even if it takes longer. We own the results.",
    icon: PenTool,
    tag: "PROFESSIONAL ETHIC"
  },
  {
    title: "Code-First Logic",
    code: "VAL-04",
    desc: "Local building codes are our floor, not our ceiling. We build for the next decade, not the next inspection.",
    icon: Cpu,
    tag: "COMPLIANCE"
  }
]

export default function ValuesPhilosophyOrganism() {
  return (
    <section className="py-24 bg-secondary-950 text-white relative overflow-hidden">
      {/* Background Tech Texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none grayscale invert">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          
          <div className="mb-20">
            <HeadingAtom 
                variant="section" 
                title="The Operating Code" 
                highlight="VALUES & PHILOSOPHY" 
            />
            <p className="mt-4 text-secondary-400 font-mono text-xs uppercase tracking-[0.3em]">
                // Protocol established 2011 // Version 4.0 Active
            </p>
          </div>

          <div className="space-y-4">
            {VALUES.map((val, index) => (
              <motion.div
                key={val.code}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative flex flex-col md:flex-row items-start md:items-center gap-6 p-8 bg-secondary-900/50 border border-white/5 hover:border-brand-400/50 transition-all duration-500 rounded-sm"
              >
                {/* ID & STATUS */}
                <div className="flex flex-col items-start gap-2 min-w-[120px]">
                    <span className="text-[10px] font-mono text-brand-500 font-bold tracking-widest">{val.code}</span>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-pulse" />
                        <span className="text-[8px] font-black text-secondary-500 uppercase">{val.tag}</span>
                    </div>
                </div>

                {/* ICON */}
                <div className="p-4 bg-secondary-800 text-brand-400 group-hover:bg-brand-400 group-hover:text-secondary-900 transition-colors duration-500 rounded-sm">
                    <val.icon size={28} strokeWidth={1.5} />
                </div>

                {/* CONTENT */}
                <div className="flex-1">
                    <h3 className="text-xl font-black uppercase tracking-tight mb-2 group-hover:text-brand-400 transition-colors">
                        {val.title}
                    </h3>
                    <p className="text-sm text-secondary-400 leading-relaxed font-medium max-w-xl">
                        {val.desc}
                    </p>
                </div>

                {/* DECORATIVE TERMINAL BRACKET */}
                <div className="absolute right-4 bottom-4 opacity-0 group-hover:opacity-20 transition-opacity">
                    <span className="text-4xl font-light text-brand-400">]</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* MISSION STATEMENT FOOTER */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 p-10 border-2 border-brand-400/20 text-center relative"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary-950 px-6">
                <HardHat className="text-brand-400" size={24} />
            </div>
            <p className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter text-white">
                "We don't just fix things. We restore the <span className="text-brand-400 underline decoration-brand-400/30 underline-offset-8">Engineering Integrity</span> of your environment."
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  )
}