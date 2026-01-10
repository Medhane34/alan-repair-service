'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Droplets, Hammer, Home, ArrowRight, Settings2 } from 'lucide-react'

// Atoms
import ButtonAtom from '@/components/Atoms/ButtonAtoms'

const CATEGORIES = [
  { id: 'all', label: 'All Systems', icon: Settings2 },
  { id: 'electrical', label: 'Electrical', icon: Zap },
  { id: 'plumbing', label: 'Plumbing', icon: Droplets },
  { id: 'structural', label: 'Structural', icon: Hammer },
]

const SERVICES_DATA = [
  {
    id: 'SVC-EL-01',
    category: 'electrical',
    title: 'Panel Upgrades',
    desc: 'Full service entrance and circuit breaker panel modernization.',
    tags: ['Safety', 'Code-Compliant'],
    urgency: 'Standard'
  },
  {
    id: 'SVC-PL-04',
    category: 'plumbing',
    title: 'Fluid Logistics',
    desc: 'Advanced leak detection and copper/PEX repiping solutions.',
    tags: ['Precision', 'High-Pressure'],
    urgency: 'Emergency'
  },
  {
    id: 'SVC-ST-09',
    category: 'structural',
    title: 'Load-Bearing Repair',
    desc: 'Structural carpentry and drywall restoration for industrial stability.',
    tags: ['Heavy-Duty', 'Frame'],
    urgency: 'Standard'
  },
  // Add more as needed...
]

export default function ServiceGridOrganism() {
  const [filter, setFilter] = useState('all')

  const filteredServices = filter === 'all' 
    ? SERVICES_DATA 
    : SERVICES_DATA.filter(s => s.category === filter)

  return (
    <section className="py-24 bg-white dark:bg-secondary-900 transition-colors">
      <div className="container mx-auto px-4">
        
        {/* MECHANICAL FILTER BAR */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex p-1.5 bg-secondary-100 dark:bg-secondary-800 rounded-handy border-2 border-secondary-200 dark:border-white/5 relative">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`relative px-6 py-3 flex items-center gap-3 z-10 transition-colors duration-300 ${
                  filter === cat.id 
                    ? 'text-secondary-900' 
                    : 'text-secondary-500 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'
                }`}
              >
                <cat.icon size={18} />
                <span className="text-[11px] font-black uppercase tracking-widest">{cat.label}</span>
                
                {filter === cat.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-brand-400 rounded-[6px] -z-10 shadow-lg"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* SERVICE GRID */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-white dark:bg-secondary-800 p-8 rounded-handy border-2 border-secondary-100 dark:border-white/5 hover:border-brand-400 transition-all shadow-industrial h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="font-mono text-[10px] font-black p-2 bg-secondary-100 dark:bg-secondary-900 text-secondary-500 dark:text-brand-400 rounded border border-secondary-200 dark:border-white/10">
                      {service.id}
                    </span>
                    {service.urgency === 'Emergency' && (
                       <div className="flex items-center gap-1.5 px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full">
                          <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                          <span className="text-[9px] font-black text-red-500 uppercase tracking-tighter">24/7 Available</span>
                       </div>
                    )}
                  </div>

                  <h3 className="text-2xl font-black text-secondary-900 dark:text-white mb-3 uppercase tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-secondary-500 dark:text-secondary-400 text-sm leading-relaxed mb-8">
                    {service.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-bold px-2 py-1 bg-secondary-50 dark:bg-secondary-900 text-secondary-400 dark:text-secondary-500 border border-secondary-100 dark:border-white/5 uppercase">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-secondary-100 dark:border-white/5">
                  <ButtonAtom 
                    variant="outline" 
                    fullWidth 
                    icon={<ArrowRight size={16}/>} 
                    iconPosition="right"
                    className="group-hover:bg-brand-400 group-hover:text-secondary-900 group-hover:border-brand-400"
                  >
                    View Specifications
                  </ButtonAtom>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}