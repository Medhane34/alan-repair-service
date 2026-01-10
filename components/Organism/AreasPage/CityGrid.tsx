'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Clock, ShieldCheck } from 'lucide-react'

// Molecules & Atoms
import CardMolecule from '@/components/Molecules/CardMolecules'
import HeadingAtom from '@/components/Atoms/HeadingAtom'

const ZONES = [
  {
    id: "ZN-CTRL-01",
    city: "Austin Central",
    neighborhoods: "Downtown, Tarrytown, Hyde Park",
    responseTime: "15-30 min",
    distance: "0 miles (HQ)",
    status: "Priority"
  },
  {
    id: "ZN-NORTH-02",
    city: "Round Rock",
    neighborhoods: "Teravista, Forest Ridge, Stone Oak",
    responseTime: "35-45 min",
    distance: "18 miles",
    status: "Active"
  },
  {
    id: "ZN-WEST-05",
    city: "West Lake Hills",
    neighborhoods: "Rollingwood, Lost Creek",
    responseTime: "20-35 min",
    distance: "6 miles",
    status: "Active"
  },
  {
    id: "ZN-SOUTH-03",
    city: "Kyle / Buda",
    neighborhoods: "Plum Creek, Shadow Creek",
    responseTime: "45-60 min",
    distance: "22 miles",
    status: "Expanding"
  }
]

export default function CityGridOrganism() {
  return (
    <section className="py-24 bg-white dark:bg-secondary-900 transition-colors">
      <div className="container mx-auto px-4">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <HeadingAtom 
                variant="section" 
                title="Regional Dispatch Units" 
                highlight="ACTIVE SERVICE ZONES" 
            />
            <div className="text-right hidden md:block">
                <span className="text-[10px] font-black text-brand-500 uppercase tracking-widest block">System Status</span>
                <span className="text-xl font-black dark:text-white uppercase tracking-tighter">Fully Operational</span>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ZONES.map((zone) => (
            <CardMolecule key={zone.id} variant="spotlight" className="flex flex-col h-full border-secondary-100 dark:border-white/5">
              
              {/* CARD HEADER: ZONE ID */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${zone.status === 'Priority' ? 'bg-brand-400 animate-pulse' : 'bg-green-500'}`} />
                    <span className="text-[10px] font-mono font-bold text-secondary-400 uppercase tracking-widest">{zone.id}</span>
                </div>
                <ShieldCheck size={16} className="text-secondary-300 dark:text-secondary-600" />
              </div>

              {/* CITY TITLE */}
              <div className="mb-6">
                <h3 className="text-2xl font-black text-secondary-900 dark:text-white uppercase tracking-tighter leading-none mb-2">
                    {zone.city}
                </h3>
                <p className="text-xs text-secondary-400 font-medium">
                    {zone.neighborhoods}
                </p>
              </div>

              {/* LOGISTICS SPECS */}
              <div className="mt-auto space-y-4 pt-6 border-t border-secondary-100 dark:border-white/5">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-secondary-500 dark:text-secondary-400">
                        <Clock size={14} className="text-brand-500" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Est. Response</span>
                    </div>
                    <span className="text-xs font-black dark:text-white">{zone.responseTime}</span>
                </div>

                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-secondary-500 dark:text-secondary-400">
                        <Navigation size={14} className="text-brand-500" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Base Distance</span>
                    </div>
                    <span className="text-xs font-black dark:text-white">{zone.distance}</span>
                </div>

                {/* THE "DISPATCH" BUTTON */}
                <button className="w-full mt-4 py-3 bg-secondary-900 dark:bg-white text-white dark:text-secondary-900 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm hover:bg-brand-400 hover:text-secondary-900 transition-colors flex items-center justify-center gap-2 group">
                    <MapPin size={14} className="group-hover:animate-bounce" />
                    Request Zone Dispatch
                </button>
              </div>

            </CardMolecule>
          ))}
        </div>
      </div>
    </section>
  )
}