'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { PhoneCall, ShieldAlert, Zap, Clock, MessageSquare } from 'lucide-react'

export default function EmergencyDispatchOrganism() {
  return (
    <section className="py-20 bg-white dark:bg-secondary-900 transition-colors relative overflow-hidden">
      
      {/* Background Accent */}
      <div className="absolute top-0 right-0 p-10 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
        <PhoneCall size={400} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* 1. EMERGENCY HOTLINE CARD */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative p-10 bg-secondary-900 rounded-handy border-l-8 border-brand-400 shadow-industrial animate-emergency-pulse"
          >
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-brand-400 rounded-sm">
                    <ShieldAlert size={24} className="text-secondary-900" />
                </div>
                <span className="text-xs font-black text-brand-400 uppercase tracking-[0.3em]">Priority Dispatch</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">
                Emergency Hotline
            </h2>
            <p className="text-secondary-400 text-sm mb-8 max-w-md font-medium">
                Immediate deployment for electrical failure, structural hazards, or critical utility leaks. 24/7 Rapid Response Active.
            </p>

            <a 
                href="+1 (614) 316-0209" 
                className="inline-flex flex-col group"
            >
                <span className="text-[10px] font-mono text-brand-500 font-bold uppercase tracking-widest mb-1 group-hover:translate-x-1 transition-transform">
                    Click to Initiate Dispatch {">"}
                </span>
                <span className="text-3xl md:text-5xl font-mono font-black text-white group-hover:text-brand-400 transition-colors">
                    +1 (614) 316-0209
                </span>
            </a>

            <div className="mt-10 pt-8 border-t border-white/10 flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-black text-secondary-500 uppercase tracking-widest">Technicians On-Call: 12</span>
                </div>
                <div className="flex items-center gap-2">
                    <Zap size={14} className="text-brand-400" />
                    <span className="text-[10px] font-black text-secondary-500 uppercase tracking-widest">Response: 60 MIN</span>
                </div>
            </div>
          </motion.div>

          {/* 2. STANDARD SUPPORT & TEXT GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            
            {/* Standard Line */}
            <div className="p-8 bg-secondary-50 dark:bg-secondary-800/50 border border-secondary-200 dark:border-white/5 rounded-handy group hover:border-brand-400/50 transition-all">
                <div className="mb-6 text-secondary-400 group-hover:text-brand-500 transition-colors">
                    <PhoneCall size={32} />
                </div>
                <h4 className="text-lg font-black text-secondary-900 dark:text-white uppercase mb-2">Standard Support</h4>
                <p className="text-xs text-secondary-500 mb-6">For project scheduling, billing, and general inquiries.</p>
                <a href="tel:+1 (614) 316-0209" className="text-xl font-mono font-bold text-secondary-900 dark:text-white hover:text-brand-500 transition-colors">
                    +1 (614) 316-0209
                </a>
            </div>

            {/* SMS Dispatch */}
            <div className="p-8 bg-secondary-50 dark:bg-secondary-800/50 border border-secondary-200 dark:border-white/5 rounded-handy group hover:border-brand-400/50 transition-all">
                <div className="mb-6 text-secondary-400 group-hover:text-brand-500 transition-colors">
                    <MessageSquare size={32} />
                </div>
                <h4 className="text-lg font-black text-secondary-900 dark:text-white uppercase mb-2">SMS Direct</h4>
                <p className="text-xs text-secondary-500 mb-6">Send site photos for a rapid text-based visual estimate.</p>
                <a href="sms:5125550199" className="text-xl font-mono font-bold text-secondary-900 dark:text-white hover:text-brand-500 transition-colors">
                    TEXT-A-PRO
                </a>
            </div>

            {/* OPERATIONAL STATUS */}
            <div className="sm:col-span-2 p-6 bg-brand-400 rounded-handy flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Clock className="text-secondary-900" size={24} />
                    <div>
                        <p className="text-[10px] font-black text-secondary-800 uppercase leading-none">Local Dispatch Time</p>
                        <p className="text-lg font-black text-secondary-900 uppercase">Mon-Fri // 08:00 - 18:00</p>
                    </div>
                </div>
                <div className="hidden md:block text-right">
                    <p className="text-[10px] font-black text-secondary-800 uppercase">System Status</p>
                    <p className="text-sm font-black text-secondary-900 uppercase">All Lines Active</p>
                </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}