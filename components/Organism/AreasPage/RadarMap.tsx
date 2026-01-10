'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Radio, Crosshair } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'

const CITIES = [
  { name: "Austin HQ", x: "50%", y: "50%", isHQ: true },
  { name: "Round Rock", x: "55%", y: "30%", isHQ: false },
  { name: "Cedar Park", x: "40%", y: "35%", isHQ: false },
  { name: "Pflugerville", x: "65%", y: "45%", isHQ: false },
  { name: "West Lake", x: "42%", y: "58%", isHQ: false },
  { name: "Bee Cave", x: "35%", y: "65%", isHQ: false },
  { name: "Kyle", x: "52%", y: "80%", isHQ: false },
]

export default function RadarMapOrganism() {
  return (
    <section className="py-24 bg-secondary-950 text-white overflow-hidden relative min-h-[700px]">
      {/* SECTION HEADER */}
      <div className="container mx-auto px-4 relative z-20 pointer-events-none">
        <div className="max-w-xl">
          <HeadingAtom 
            variant="section" 
            title="Service Radius" 
            highlight="LIVE DISPATCH MAP" 
          />
          <p className="text-secondary-400 mt-4 font-mono text-xs uppercase tracking-widest">
            Scanning Texas Central Sector // 24/7 Readiness Active
          </p>
        </div>
      </div>

      {/* RADAR INTERFACE */}
      <div className="absolute inset-0 flex items-center justify-center pt-20">
        <div className="relative w-[600px] h-[600px] md:w-[800px] md:h-[800px]">
          
          {/* 1. CONCENTRIC RINGS */}
          {[1, 2, 3].map((ring) => (
            <div 
              key={ring}
              className="absolute inset-0 border border-brand-400/10 rounded-full"
              style={{ margin: `${ring * 15}%` }}
            />
          ))}

          {/* 2. THE ROTATING SWEEP */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 z-10 origin-center"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0deg, rgba(251, 191, 36, 0.2) 30deg, transparent 60deg)'
            }}
          />

          {/* 3. CITY PINGS */}
          {CITIES.map((city, i) => (
            <motion.div
              key={city.name}
              className="absolute z-20 group"
              style={{ left: city.x, top: city.y }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              {/* The Pulse */}
              <div className="relative flex items-center justify-center">
                <div className={`absolute w-3 h-3 rounded-full ${city.isHQ ? 'bg-brand-400' : 'bg-brand-400/50'}`} />
                <motion.div 
                  animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute w-4 h-4 bg-brand-400 rounded-full"
                />
                
                {/* City Label */}
                <div className="ml-8 opacity-0 group-hover:opacity-100 transition-opacity bg-secondary-900/90 border border-brand-400/30 p-2 rounded backdrop-blur-sm whitespace-nowrap">
                  <p className="text-[10px] font-black uppercase tracking-tighter text-white">
                    {city.name} {city.isHQ && <span className="text-brand-400 text-[8px]">[COMMAND]</span>}
                  </p>
                  <p className="text-[8px] font-mono text-secondary-400">STATUS: OPERATIONAL</p>
                </div>
              </div>
            </motion.div>
          ))}

          {/* 4. CROSSHAIR OVERLAY */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
            <div className="w-full h-px bg-brand-400" />
            <div className="h-full w-px bg-brand-400 absolute" />
            <Crosshair className="text-brand-400 absolute" size={40} />
          </div>

        </div>
      </div>

      {/* FOOTER DATA READOUT */}
      <div className="absolute bottom-10 left-10 z-20 hidden lg:block">
        <div className="font-mono text-[10px] text-brand-400 space-y-1">
          <p className="flex items-center gap-2"><Radio size={12} /> SIGNAL STRENGTH: OPTIMAL</p>
          <p>LAT: 30.2672° N | LONG: 97.7431° W</p>
          <p>ACTIVE FLEET: 12 UNITS</p>
        </div>
      </div>
    </section>
  )
}