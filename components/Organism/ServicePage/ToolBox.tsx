'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Target, Cpu, Activity } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'

const TOOLS = [
  {
    name: "Thermal Diagnostics",
    brand: "FLIR® Systems",
    function: "Non-destructive leak & heat detection",
    accuracy: "±0.1°C Precision",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070", 
    category: "Electrical / Plumbing"
  },
  {
    name: "Laser Alignment",
    brand: "Bosch Professional",
    function: "Structural leveling & grading",
    accuracy: "0.01mm Tolerance",
    image: "https://images.unsplash.com/photo-1572916138170-11cc6484391a?q=80&w=2070",
    category: "Structural"
  },
  {
    name: "Circuit Analysis",
    brand: "Klein Tools",
    function: "Digital load & fault mapping",
    accuracy: "100% Signal Integrity",
    image: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=2070",
    category: "Electrical"
  }
]

export default function EquipmentToolboxOrganism() {
  return (
    <section className="py-24 bg-secondary-950 text-white overflow-hidden relative">
      {/* BACKGROUND BLUEPRINT GRID */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(circle, #475569 1px, transparent 1px)`, backgroundSize: '30px 30px' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <HeadingAtom 
                variant="section" 
                title="Industrial Arsenal" 
                highlight="PRECISION EQUIPMENT" 
            />
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-handy border border-white/10">
                <Activity className="text-brand-400 animate-pulse" size={20} />
                <span className="text-[10px] font-black uppercase tracking-widest text-secondary-400">
                    Diagnostics Calibrated: <span className="text-white">Active</span>
                </span>
            </div>
        </div>

        {/* SCANNER LINE ANIMATION */}
        <motion.div 
          initial={{ top: "-10%" }}
          whileInView={{ top: "110%" }}
          viewport={{ once: true }}
          transition={{ duration: 3, ease: "linear" }}
          className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-400 to-transparent z-30 shadow-[0_0_15px_rgba(251,191,36,0.8)] opacity-70"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TOOLS.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative bg-secondary-900 border-2 border-white/5 rounded-handy overflow-hidden flex flex-col"
            >
              {/* TOOL IMAGE AREA */}
              <div className="relative aspect-square overflow-hidden bg-secondary-800">
                {/* Image Component */}
                <img 
                  src={tool.image} 
                  alt={tool.name}
                  className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-80 transition-all duration-700 ease-in-out"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900 via-transparent to-transparent opacity-80" />
                
                <div className="absolute top-4 left-4 text-[10px] font-mono text-brand-400 z-20">
                    LOG_SYS::{index + 1042}
                </div>
                
                {/* HUD CROSSHAIR DECORATION */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none">
                    <div className="w-2/3 h-2/3 border border-brand-400/40 rounded-full animate-spin-slow" />
                    <Target className="absolute text-brand-400" size={48} />
                </div>
              </div>

              {/* TECH SPEC OVERLAY */}
              <div className="p-8 border-t border-white/10 relative bg-secondary-900 flex-grow">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-black text-brand-400 uppercase tracking-tighter bg-brand-400/10 px-2 py-1 rounded border border-brand-400/20">
                        {tool.brand}
                    </span>
                    <ShieldCheck size={18} className="text-brand-500" />
                </div>
                
                <h3 className="text-xl font-black mb-2 uppercase tracking-tight text-white group-hover:text-brand-400 transition-colors">
                    {tool.name}
                </h3>
                <p className="text-secondary-400 text-xs leading-relaxed mb-6">
                    {tool.function}
                </p>

                {/* SPEC TABLE */}
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
                    <div>
                        <span className="block text-[8px] font-black text-secondary-500 uppercase tracking-[0.2em] mb-1">Precision</span>
                        <span className="text-[11px] font-mono font-bold text-white">{tool.accuracy}</span>
                    </div>
                    <div>
                        <span className="block text-[8px] font-black text-secondary-500 uppercase tracking-[0.2em] mb-1">Sector</span>
                        <span className="text-[11px] font-mono font-bold text-brand-400 uppercase">{tool.category.split(' / ')[0]}</span>
                    </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}