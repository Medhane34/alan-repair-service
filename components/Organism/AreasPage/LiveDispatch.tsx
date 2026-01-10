'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, ShieldCheck, Terminal } from 'lucide-react'

const RECENT_JOBS = [
  "08:14 AM - ZN-CTRL-01: ELECTRICAL PANEL UPGRADE [SUCCESS]",
  "09:30 AM - ZN-NORTH-02: MAIN LINE DIAGNOSTIC [COMPLETE]",
  "10:45 AM - ZN-WEST-05: STRUCTURAL FRAME REPAIR [IN-PROGRESS]",
  "11:20 AM - ZN-SOUTH-03: EMERGENCY LEAK DETECTION [DEPLOYED]",
  "12:05 PM - ZN-CTRL-01: HVAC SYSTEM CALIBRATION [SUCCESS]",
]

export default function LiveDispatchTickerOrganism() {
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    // Automatically sets the date to current Month and Year
    const date = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
    setCurrentDate(date.toUpperCase());
  }, []);

  return (
    <section className="bg-secondary-950 border-y border-white/10 py-4 overflow-hidden relative">
      <div className="flex items-center">
        
        {/* FIXED LABEL: COMPLIANCE STATUS */}
        <div className="flex items-center gap-4 px-8 bg-secondary-950 z-20 shadow-[20px_0_30px_rgba(2,6,23,1)]">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-white uppercase tracking-widest whitespace-nowrap">
              System Status: <span className="text-brand-400">Operational</span>
            </span>
          </div>
          
          <div className="h-8 w-px bg-white/10 mx-2" />
          
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-brand-400" size={14} />
            <span className="text-[10px] font-mono text-secondary-400 uppercase whitespace-nowrap">
              Last Compliance Audit: <span className="text-white font-bold">{currentDate}</span>
            </span>
          </div>
        </div>

        {/* SCROLLING TICKER */}
        <div className="relative flex overflow-x-hidden flex-1">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap gap-12 items-center"
          >
            {/* Double the array for seamless looping */}
            {[...RECENT_JOBS, ...RECENT_JOBS].map((job, index) => (
              <div key={index} className="flex items-center gap-3">
                <Terminal size={12} className="text-secondary-600" />
                <span className="text-[10px] font-mono font-medium text-secondary-400 tracking-tighter">
                  {job}
                </span>
                <span className="text-white/20 px-4">|</span>
              </div>
            ))}
          </motion.div>
          
          {/* Gradient Overlay for Fade Out */}
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-secondary-950 to-transparent z-10" />
        </div>

        {/* RIGHT SIDE: LIVE ACTION CTA */}
        <div className="hidden lg:flex items-center gap-4 px-8 bg-secondary-950 z-20 shadow-[-20px_0_30px_rgba(2,6,23,1)]">
           <Activity size={16} className="text-brand-400 animate-pulse" />
           <span className="text-[10px] font-black text-white uppercase tracking-widest">
             Real-Time Dispatch Active
           </span>
        </div>

      </div>
    </section>
  )
}