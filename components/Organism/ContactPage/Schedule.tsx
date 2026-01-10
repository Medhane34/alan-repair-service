'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Clock, AlertTriangle, CheckCircle2 } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'

const SCHEDULE = [
  { day: "Monday", hours: "08:00 - 18:00", status: "Operational", type: "Full Fleet" },
  { day: "Tuesday", hours: "08:00 - 18:00", status: "Operational", type: "Full Fleet" },
  { day: "Wednesday", hours: "08:00 - 18:00", status: "Operational", type: "Full Fleet" },
  { day: "Thursday", hours: "08:00 - 18:00", status: "Operational", type: "Full Fleet" },
  { day: "Friday", hours: "08:00 - 18:00", status: "Operational", type: "Full Fleet" },
  { day: "Saturday", hours: "10:00 - 15:00", status: "Limited", type: "Rapid Response" },
  { day: "Sunday", hours: "Emergency Only", status: "Restricted", type: "On-Call Dispatch" },
]

export default function ShiftScheduleOrganism() {
  return (
    <section className="py-24 bg-white dark:bg-secondary-900 transition-colors">
      <div className="container mx-auto px-4">
        
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <HeadingAtom 
                variant="section" 
                title="Service Availability" 
                highlight="SHIFT SCHEDULE" 
              />
              <p className="text-secondary-500 font-mono text-[10px] uppercase tracking-widest mt-2">
                // Log Ref: OPS-SCHEDULE-2026
              </p>
            </div>
            <div className="hidden md:block text-right border-l-2 border-brand-400 pl-4">
              <span className="text-[10px] font-black text-secondary-400 uppercase tracking-tighter">Current Zone Time</span>
              <p className="text-xl font-black text-secondary-900 dark:text-white leading-none mt-1">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })} CST
              </p>
            </div>
          </div>

          {/* THE LEDGER TABLE */}
          <div className="border-2 border-secondary-900 dark:border-white/10 overflow-hidden shadow-industrial">
            {/* Header */}
            <div className="grid grid-cols-4 bg-secondary-900 text-brand-400 px-6 py-4 font-mono text-[10px] font-bold uppercase tracking-widest">
              <div>Reporting Day</div>
              <div>Operating Window</div>
              <div>Dispatch Status</div>
              <div className="text-right">Service Tier</div>
            </div>

            {/* Rows */}
            {SCHEDULE.map((item, index) => (
              <motion.div 
                key={item.day}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`grid grid-cols-4 px-6 py-5 border-b border-secondary-100 dark:border-white/5 items-center last:border-0 hover:bg-secondary-50 dark:hover:bg-white/[0.02] transition-colors`}
              >
                <div className="font-black text-secondary-900 dark:text-white uppercase tracking-tight">
                  {item.day}
                </div>
                
                <div className="font-mono text-xs text-secondary-500 dark:text-secondary-400">
                  {item.hours}
                </div>

                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    item.status === 'Operational' ? 'bg-green-500' : 
                    item.status === 'Limited' ? 'bg-brand-400' : 'bg-red-500'
                  }`} />
                  <span className="text-[10px] font-bold uppercase text-secondary-600 dark:text-secondary-300">
                    {item.status}
                  </span>
                </div>

                <div className="text-right">
                  <span className="inline-block px-2 py-1 bg-secondary-100 dark:bg-secondary-800 text-secondary-500 dark:text-secondary-400 text-[9px] font-black uppercase tracking-tighter rounded-sm">
                    {item.type}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* EMERGENCY FOOTNOTE */}
          <div className="mt-8 flex items-start gap-4 p-6 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-sm">
            <AlertTriangle className="text-red-600 shrink-0" size={20} />
            <div>
              <h5 className="text-xs font-black text-red-700 dark:text-red-400 uppercase mb-1">Emergency Deployment Notice</h5>
              <p className="text-[11px] text-red-600/80 dark:text-red-400/60 leading-relaxed font-medium">
                Outside of standard operating windows, only "Restricted Tier" emergency calls are processed. Rapid Response fees apply to all deployments between 20:00 and 06:00.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}