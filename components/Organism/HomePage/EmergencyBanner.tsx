'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Phone, ShieldAlert, Zap, ArrowRight } from 'lucide-react'
import ButtonAtom from '@/components/Atoms/ButtonAtoms'

interface EmergencyBannerProps {
  title?: string;
  subtitle?: string;
  phone?: string;
  variant?: 'danger' | 'warning';
}

export default function EmergencyBannerOrganism({
  title = "Home Emergency? We're On Standby.",
  subtitle = "Rapid dispatch available 24/7 for electrical, plumbing, and structural failures.",
  phone = "+1 (614) 316-0209",
  variant = 'danger'
}: EmergencyBannerProps) {
  
  const accentColor = variant === 'danger' ? 'bg-red-600' : 'bg-brand-400';

  return (
    <section className="relative py-16 overflow-hidden bg-secondary-900 group">
      {/* 1. BACKGROUND HAZARD STRIPES (Industrial Texture) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="h-full w-full" style={{
          backgroundImage: `linear-gradient(45deg, #fbbf24 25%, transparent 25%, transparent 50%, #fbbf24 50%, #fbbf24 75%, transparent 75%, transparent)`,
          backgroundSize: '100px 100px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 bg-white/5 backdrop-blur-sm p-8 md:p-12 rounded-handy border-2 border-white/10 group-hover:border-brand-400/30 transition-all duration-500">
          
          {/* LEFT: LIVE STATUS & CONTENT */}
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-3">
              {/* Live Pulse Indicator */}
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500 dark:text-red-400">
                Live Dispatch Active
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              {title}
            </h2>
            
            <p className="text-secondary-400 max-w-xl text-lg">
              {subtitle}
            </p>

            <div className="flex flex-wrap gap-6 pt-4">
               {['Licensed Response', '60 Min Arrival', 'No Hidden Fees'].map((badge) => (
                 <div key={badge} className="flex items-center gap-2 text-[10px] font-bold text-white uppercase tracking-widest">
                    <ShieldAlert size={14} className="text-brand-400" /> {badge}
                 </div>
               ))}
            </div>
          </div>

          {/* RIGHT: THE ACTION BOX */}
          <div className="w-full lg:w-auto">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-brand-400 p-1 rounded-handy shadow-[0_20px_50px_rgba(251,191,36,0.2)]"
            >
              <a 
                href={`tel:${phone}`}
                className="flex flex-col items-center justify-center bg-secondary-900 p-8 rounded-[14px] border border-brand-400/20 hover:bg-secondary-800 transition-colors"
              >
                <span className="text-brand-400 text-[10px] font-black uppercase tracking-widest mb-2">Click to Call Now</span>
                <div className="flex items-center gap-4 text-white">
                    <div className="p-3 bg-brand-400 rounded-full text-secondary-900">
                        <Phone size={24} fill="currentColor" />
                    </div>
                    <span className="text-2xl md:text-4xl font-black tracking-tighter">{phone}</span>
                </div>
                <div className="mt-6 w-full pt-4 border-t border-white/5 flex justify-between items-center text-secondary-500">
                    <span className="text-[9px] font-bold uppercase">Emergency Line 01</span>
                    <ArrowRight size={16} />
                </div>
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}