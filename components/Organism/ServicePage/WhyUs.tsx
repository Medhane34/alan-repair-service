'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useSpring, useTransform } from 'framer-motion'
import { ShieldCheck, Zap, Clock, Gavel, Award } from 'lucide-react'

// Atoms & Molecules
import HeadingAtom from '@/components/Atoms/HeadingAtom'
import CardMolecule from '@/components/Molecules/CardMolecules'

const REASONS = [
  {
    id: 'USP-01',
    title: "Industrial Precision",
    value: 99,
    suffix: "%",
    desc: "Diagnostic accuracy using thermal mapping and digital circuit analysis.",
    icon: Zap
  },
  {
  id: 'USP-02', // Updated ID to maintain sequence
  title: "OCILB Licensed",
  value: 100,
  suffix: "%",
  desc: "Master-level engineering. Every technician is vetted and holds current state-level master trade licenses.",
  icon: Award // Replace ShieldCheck with a Lucide 'Award' or 'HardHat' icon
},
  {
    id: 'USP-03',
    title: "Response Velocity",
    value: 60,
    suffix: "m",
    desc: "Average arrival time for emergency structural and electrical failures.",
    icon: Clock
  },
  {
    id: 'USP-04',
    title: "Code Compliance",
    value: 100,
    suffix: "%",
    desc: "Zero-recall policy. Every fix meets or exceeds local regulatory standards.",
    icon: Gavel
  }
]

// Animated Counter Sub-component
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const spring = useSpring(0, { stiffness: 45, damping: 15 })
  const display = useTransform(spring, (latest) => Math.floor(latest).toLocaleString())

  useEffect(() => {
    if (inView) spring.set(value)
  }, [inView, value, spring])

  return (
    <span ref={ref} className="text-4xl font-black text-white font-mono tracking-tighter">
      <motion.span>{display}</motion.span>{suffix}
    </span>
  )
}

export default function WhyUsOrganism() {
  return (
    <section className="py-24 bg-secondary-50 dark:bg-secondary-950 transition-colors relative overflow-hidden">
      {/* Background Watermark */}
      {/* Background Watermark - Fixed for Dark Mode */}
<div className="absolute -right-20 top-20 pointer-events-none select-none">
  <span className="text-[20rem] font-black leading-none text-secondary-900/[0.03] dark:text-black/[0.03]">
    CERTIFIED
  </span>
</div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <HeadingAtom 
                variant="section" 
                title="The HandyPro Standard" 
                highlight="WHY PROFESSIONALS CHOOSE US" 
            />
            <div className="flex items-center gap-2 text-brand-500 font-bold uppercase text-[10px] tracking-widest border-b-2 border-brand-400 pb-2">
                <Award size={16} /> 15+ Years Technical Excellence
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map((reason) => (
            <CardMolecule 
                key={reason.id} 
                variant="spotlight" 
                className="group border-secondary-100 dark:border-white/5"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                    <div className="p-3 bg-secondary-100 dark:bg-secondary-800 rounded-sm text-brand-500 group-hover:bg-brand-400 group-hover:text-secondary-900 transition-colors duration-500">
                        <reason.icon size={24} />
                    </div>
                    <span className="text-[9px] font-mono font-bold text-secondary-400 uppercase tracking-widest">
                        {reason.id}
                    </span>
                </div>

                <div className="space-y-2">
                    <Counter value={reason.value} suffix={reason.suffix} />
                    <h3 className="text-lg font-black text-secondary-900 dark:text-white uppercase tracking-tight leading-tight">
                        {reason.title}
                    </h3>
                </div>

                <p className="text-sm text-secondary-500 dark:text-secondary-400 leading-relaxed">
                    {reason.desc}
                </p>

                {/* Industrial HUD Detail */}
                <div className="pt-4 flex items-center gap-2 opacity-30 group-hover:opacity-100 transition-opacity">
                    <div className="h-[2px] w-8 bg-brand-400" />
                    <span className="text-[8px] font-black uppercase text-secondary-400 tracking-[0.2em]">Verified System</span>
                </div>
              </div>
            </CardMolecule>
          ))}
        </div>
      </div>
    </section>
  )
}