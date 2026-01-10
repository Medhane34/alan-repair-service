'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Truck, Box, ExternalLink } from 'lucide-react'

export default function ServiceAreaMapOrganism() {
  return (
    <section className="py-20 bg-secondary-50 dark:bg-secondary-950 transition-colors">
      <div className="container mx-auto px-4">
        
        <div className="flex flex-col lg:flex-row bg-white dark:bg-secondary-900 rounded-handy shadow-industrial overflow-hidden border border-secondary-200 dark:border-white/5">
          
          {/* 1. LOGISTICS SIDEBAR */}
          <div className="w-full lg:w-1/3 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-secondary-200 dark:border-white/5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 rounded-sm mb-6">
              <Navigation size={14} className="animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest">Base of Operations</span>
            </div>

            <h3 className="text-3xl font-black text-secondary-900 dark:text-white uppercase leading-tight mb-6">
              Central Dispatch <br/> & Logistics
            </h3>

            <div className="space-y-8">
              {/* Address Block */}
              <div>
                <h4 className="text-[10px] font-black text-secondary-400 uppercase tracking-widest mb-2">HQ Address</h4>
                <p className="text-secondary-700 dark:text-secondary-300 font-bold">
                  8901 Industrial Way, Suite 400<br/>
                  Austin, TX 78744
                </p>
                <a href="#" className="inline-flex items-center gap-2 mt-2 text-brand-600 dark:text-brand-500 text-sm font-black uppercase hover:underline">
                  Get Directions <ExternalLink size={14} />
                </a>
              </div>

              {/* Service Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-secondary-50 dark:bg-secondary-800/50 rounded-sm">
                    <Truck size={20} className="text-brand-500 mb-2" />
                    <p className="text-[10px] font-black text-secondary-400 uppercase">Coverage</p>
                    <p className="text-lg font-black text-secondary-900 dark:text-white">50 MI RADIUS</p>
                </div>
                <div className="p-4 bg-secondary-50 dark:bg-secondary-800/50 rounded-sm">
                    <Box size={20} className="text-brand-500 mb-2" />
                    <p className="text-[10px] font-black text-secondary-400 uppercase">Facility</p>
                    <p className="text-lg font-black text-secondary-900 dark:text-white">12K SQ FT</p>
                </div>
              </div>

              <p className="text-xs text-secondary-500 italic border-l-2 border-brand-400 pl-4">
                "Strategically located near I-35 for rapid deployment to the Greater Austin industrial corridor."
              </p>
            </div>
          </div>

          {/* 2. THE MAP INTERFACE */}
          <div className="w-full lg:w-2/3 h-[400px] lg:h-auto relative bg-secondary-200 dark:bg-secondary-800">
            
            {/* Styled Map (Placeholder for Google Map Embed) */}
            <div className="absolute inset-0 grayscale contrast-125 brightness-75 dark:brightness-50 opacity-80">
                {/* Replace this with your Google Maps Iframe or Library */}
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1605841561924-926295c558fd?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dXNhJTIwbWFwfGVufDB8fDB8fHww')] bg-cover bg-center" />
            </div>

            {/* RADAR PING OVERLAY */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative flex items-center justify-center">
                    <div className="absolute w-32 h-32 border-2 border-brand-400/30 rounded-full animate-ping" />
                    <div className="absolute w-16 h-16 border border-brand-400/50 rounded-full animate-ping [animation-delay:0.5s]" />
                    <div className="z-10 p-3 bg-secondary-900 text-brand-400 rounded-full shadow-2xl border-2 border-brand-400">
                        <MapPin size={24} />
                    </div>
                </div>
            </div>

            {/* Map HUD UI */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between pointer-events-none">
                <div className="px-4 py-2 bg-secondary-900/90 backdrop-blur-md border border-white/10 rounded-sm text-[10px] font-mono text-white flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    GPS SIGNAL: ACTIVE
                    <span className="text-secondary-500">|</span>
                    LAT: 30.2672 N
                    <span className="text-secondary-500">|</span>
                    LONG: 97.7431 W
                </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}