'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X, ArrowRight, ThermometerSnowflake } from 'lucide-react'
import Link from 'next/link'

// Components
import {
  WrenchIcon,
  LightbulbIcon,
  HammerIcon,
} from 'lucide-react'
import HeadingAtom from '@/components/Atoms/HeadingAtom'
import CardMolecule from '@/components/Molecules/CardMolecules'
import ButtonAtom from '@/components/Atoms/ButtonAtoms'
import { scaleVariants, fadeVariants, staggerContainer } from '@/lib/motion'

export default function ServiceMosaicOrganism() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const MOSAIC_SERVICES = [
    {
      id: 'general-repairs',
      title: 'General Home Repairs',
      desc: 'From leaky faucets to drywall patches, we handle all your household fixes with precision.',
      Icon: WrenchIcon,
      tags: ['Popular', 'Home'],
      size: 'tall', // Can be 'tall', 'wide', or 'normal'
    },
    {
      id: 'electrical-services',
      title: 'Electrical Services',
      desc: 'Safe and reliable electrical installations, repairs, and upgrades for your home or business.',
      Icon: LightbulbIcon,
      tags: ['Safety', 'Pro'],
      size: 'normal',
    },
    {
      id: 'plumbing-solutions',
      title: 'Plumbing Solutions',
      desc: 'Expert plumbing repairs, installations, and maintenance to keep your water flowing smoothly.',
      Icon: WrenchIcon,
      tags: ['Urgent', 'Water'],
      size: 'normal',
    },
    {
      id: 'hvac-refrigeration',
      title: 'Heating & Cooling Systems',
      desc: 'Expert heater service, commercial fridge installation, and full HVAC maintenance for optimal climate control.',
      Icon: ThermometerSnowflake, // Updated icon for HVAC/Cooling
      tags: ['Industrial', 'HVAC'],
      size: 'wide',
    },
   
    // Add more services as needed
  ];

  return (
    <section className="py-24 bg-white dark:bg-secondary-900 transition-colors duration-500 overflow-hidden">
      <div className="container mx-auto px-4">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <HeadingAtom 
                variant="section" 
                title="Our Service Capabilities" 
                highlight="MODERN CRAFTSMANSHIP" 
            />
            <div className="flex items-center gap-2 px-3 py-1 bg-brand-400/10 rounded-full border border-brand-400/20">
                 <div className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-brand-600 dark:text-brand-400">
                    Click card for details
                 </span>
            </div>
        </div>

        {/* Mosaic Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6"
        >
          {MOSAIC_SERVICES.map((service) => {
            const isTall = service.size === 'tall';
            const isWide = service.size === 'wide';

            return (
              <motion.div
                key={service.id}
                variants={scaleVariants}
                whileHover="hover"
                layoutId={service.id}
                className={`
                  ${isTall ? 'md:row-span-2' : ''}
                  ${isWide ? 'md:col-span-2' : ''}
                `}
              >
                <CardMolecule 
                  variant={isTall ? 'default' : 'spotlight'}
                  // FIX: Forced high-contrast borders for Dark Mode
                  className="h-full flex flex-col justify-between group cursor-pointer border-2 border-secondary-100 dark:border-white/5 hover:border-brand-400 transition-all duration-300"
                  onClick={() => setSelectedId(service.id)}
                >
                  <div className="w-full">
                      <div className="flex justify-between items-start mb-6">
                          <div className="p-3 bg-brand-400 rounded-handy shadow-lg group-hover:scale-110 transition-transform">
                             <service.Icon size={28} className="text-secondary-900" />
                          </div>
                          
                          <div className="flex gap-2 items-center">
                            {service.tags.map(tag => (
                              <span key={tag} className="text-[9px] font-bold px-2 py-1 bg-secondary-900 dark:bg-brand-400 text-brand-400 dark:text-secondary-900 rounded-sm uppercase">
                                {tag}
                              </span>
                            ))}
                            <ArrowUpRight className="text-secondary-300 group-hover:text-brand-400 transition-all" />
                          </div>
                      </div>

                      {/* FIX: Explicit Text Colors for Dark Mode */}
                      <h3 className="text-2xl font-black font-heading text-secondary-900 dark:text-white mb-3">
                        {service.title}
                      </h3>
                      
                      <p className="text-secondary-600 dark:text-secondary-400 text-sm leading-relaxed mb-6">
                          {service.desc}
                      </p>

                      {isTall && (
                        <div className="grid grid-cols-2 gap-3 py-6 border-y border-secondary-100 dark:border-white/10 mb-6">
                            {['Drywall', 'Painting', 'Carpentry', 'Assembly'].map(item => (
                                <div key={item} className="flex items-center gap-2 text-[10px] font-bold uppercase text-secondary-500 dark:text-secondary-300">
                                    <div className="w-1.5 h-1.5 bg-brand-400 rounded-full" /> {item}
                                </div>
                            ))}
                        </div>
                      )}
                  </div>

                  {/* FIX: First Card Redirection Button */}
                  {isTall && (
                    <Link href="/services" onClick={(e) => e.stopPropagation()}>
                        <ButtonAtom variant="primary" fullWidth icon={<ArrowRight size={16}/>} iconPosition="right">
                            Explore All Services
                        </ButtonAtom>
                    </Link>
                  )}
                </CardMolecule>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* FIX: Improved Modal with Visible Close Button */}
      <AnimatePresence>
        {selectedId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-secondary-900/80 backdrop-blur-md">
            <motion.div 
              layoutId={selectedId}
              className="bg-white dark:bg-secondary-800 p-8 rounded-handy max-w-2xl w-full shadow-2xl border-2 border-brand-400 relative"
            >
              {/* FIXED CLOSE BUTTON */}
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-brand-400 text-secondary-900 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform z-10"
              >
                <X size={24} strokeWidth={3} />
              </button>

              <div className="py-6">
                <span className="text-brand-500 font-black uppercase tracking-widest text-xs">Service Overview</span>
                <h2 className="text-4xl font-black text-secondary-900 dark:text-white mt-2 mb-6">
                    {MOSAIC_SERVICES.find(s => s.id === selectedId)?.title}
                </h2>
                <p className="text-secondary-600 dark:text-secondary-300 text-lg leading-relaxed">
                    We deliver professional, high-grade results. Our technicians arrive with full equipment to ensure your project is completed to industrial standards.
                </p>
                <div className="mt-8">
                    <ButtonAtom variant="primary" size="lg">Book This Service</ButtonAtom>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}