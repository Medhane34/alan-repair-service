'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FileCheck, ShieldAlert, HardHat, Scale, Download, Check } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'
import ButtonAtom from '@/components/Atoms/ButtonAtoms'

const STANDARDS = [
  {
    title: "OSHA Compliant",
    code: "REG-1910.12",
    desc: "Strict adherence to federal workplace safety standards for high-voltage and structural repair.",
    icon: HardHat
  },
  {
    title: "$2M Liability",
    code: "INS-PRO-99",
    desc: "Comprehensive general liability coverage protecting your property against unforeseen failures.",
    icon: ShieldAlert
  },
  {
    title: "Licensed Techs",
    code: "TX-MAS-402",
    desc: "All lead technicians hold Master-level licenses in their respective trades (Electrical/Plumbing).",
    icon: FileCheck
  },
  {
    title: "Building Code+",
    code: "ICC-2024-V2",
    desc: "Our internal protocol exceeds the International Construction Code (ICC) for durability.",
    icon: Scale
  }
]

export default function LocalStandardsOrganism() {
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    const date = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
    setCurrentDate(date.toUpperCase());
  }, []);

  return (
    <section className="py-24 bg-secondary-50 dark:bg-secondary-950 transition-colors relative overflow-hidden">
      
      {/* 1. THE DIGITAL SCAN LINE */}
      <motion.div 
        animate={{ top: ['-10%', '110%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-px bg-brand-400/30 z-10 pointer-events-none shadow-[0_0_15px_rgba(251,191,36,0.2)]"
      />

      {/* 2. BACKGROUND WATERMARK */}
      <div className="absolute -left-10 bottom-0 opacity-[0.03] dark:opacity-[0.02] pointer-events-none select-none">
        <HardHat size={600} strokeWidth={1} />
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-400/10 border border-brand-400/20 rounded-sm mb-6">
              <Check size={14} className="text-brand-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">
                Audit Status: Verified {currentDate}
              </span>
            </div>

            <HeadingAtom 
                variant="section" 
                title="Compliance Protocol" 
                highlight="CERTIFIED OPERATIONAL STANDARDS" 
            />
            
            <p className="mt-6 text-secondary-600 dark:text-secondary-400 leading-relaxed max-w-xl">
              Our "Zero-Deviation" policy ensures every installation is cross-referenced against local building codes and federal safety regulations. We don't just meet standards; we document them.
            </p>
            
            <div className="mt-10 flex flex-wrap gap-4">
                <ButtonAtom variant="primary" icon={<Download size={18}/>} iconPosition="left">
                    Download Compliance Pack
                </ButtonAtom>
                <div className="flex flex-col justify-center px-4 border-l-2 border-secondary-200 dark:border-white/10">
                    <span className="text-[10px] font-mono text-secondary-400 uppercase">Registry ID</span>
                    <span className="text-xs font-black text-secondary-900 dark:text-white">HP-TX-992044</span>
                </div>
            </div>
          </div>

          {/* RIGHT GRID: THE "STAMPED" BADGES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STANDARDS.map((std, index) => (
              <motion.div
                key={std.title}
                initial={{ opacity: 0, scale: 1.5, rotate: -5 }} // Start "off-page" and rotated
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 15, // Low damping creates the "slam" bounce effect
                  delay: index * 0.15 
                }}
                className="relative p-8 bg-white dark:bg-secondary-900 border border-secondary-100 dark:border-white/5 group rounded-handy shadow-industrial hover:border-brand-400 transition-colors"
              >
                {/* HUD Elements */}
                <div className="absolute top-2 right-2 flex gap-1 opacity-20">
                    <div className="w-1 h-1 bg-brand-400" />
                    <div className="w-1 h-1 bg-brand-400" />
                </div>

                <div className="flex flex-col items-center text-center">
                    <div className="mb-6 p-4 bg-secondary-50 dark:bg-secondary-800 text-brand-500 rounded-full group-hover:bg-brand-400 group-hover:text-secondary-900 transition-all duration-300">
                        <std.icon size={32} />
                    </div>
                    
                    <span className="text-[9px] font-mono font-bold text-brand-500 uppercase tracking-widest mb-2">
                        {std.code}
                    </span>
                    
                    <h4 className="text-lg font-black text-secondary-900 dark:text-white uppercase tracking-tight mb-3">
                        {std.title}
                    </h4>
                    
                    <p className="text-[11px] text-secondary-500 dark:text-secondary-400 leading-relaxed font-medium">
                        {std.desc}
                    </p>
                </div>

                {/* Corner Accents */}
                <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-transparent group-hover:border-brand-400 transition-colors" />
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}