'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Wrench, Award, MapPin } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'
import CardMolecule from '@/components/Molecules/CardMolecules'

const TEAM = [
  {
    name: "Tsega",
    role: "Master Electrician",
    id: "TECH-ID: 4401-A",
    specialty: "High-Voltage Systems",
    exp: "18 Years",
    zone: "Austin Central",
    skills: { electrical: 100, safety: 100, structural: 85 }
  },
  {
    name: "Sarah Jenkins",
    role: "Structural Engineer",
    id: "TECH-ID: 4402-B",
    specialty: "Foundation Diagnostics",
    exp: "12 Years",
    zone: "West Lake Hills",
    skills: { structural: 100, diagnostics: 95, safety: 100 }
  },
  {
    name: "David 'Tex' Miller",
    role: "HVAC Specialist",
    id: "TECH-ID: 4403-C",
    specialty: "Climate Control Systems",
    exp: "15 Years",
    zone: "Round Rock",
    skills: { thermal: 95, electrical: 90, mechanical: 100 }
  }
]

export default function TeamBioOrganism() {
  return (
    <section className="py-24 bg-white dark:bg-secondary-900 transition-colors relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        
        <div className="mb-16">
          <HeadingAtom 
            variant="section" 
            title="Field Command" 
            highlight="MASTER TECHNICIANS" 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM.map((member, index) => (
            <CardMolecule 
              key={member.id} 
              variant="spotlight" 
              className="p-0 overflow-hidden border-secondary-100 dark:border-white/5"
            >
              {/* IMAGE AREA WITH SCANNING EFFECT */}
              <div className="relative h-64 bg-secondary-200 dark:bg-secondary-800 group overflow-hidden">
                <div className="absolute inset-0 bg-secondary-900/20 mix-blend-multiply z-10" />
                {/* Vertical Scan Line Animation */}
                <motion.div 
                  animate={{ top: ['-10%', '110%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-1 bg-brand-400/50 z-20 pointer-events-none blur-[2px]"
                />
                {/* Placeholder for real image */}
                <div className="absolute inset-0 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-700">
                  <span className="text-secondary-400 font-black text-4xl opacity-20 uppercase tracking-tighter">
                    {member.name.split(' ')[0]}
                  </span>
                </div>
                
                {/* ZONE TAG */}
                <div className="absolute bottom-4 left-4 z-30 flex items-center gap-2 bg-secondary-900 px-3 py-1 rounded-sm border border-brand-400/30">
                  <MapPin size={10} className="text-brand-400" />
                  <span className="text-[9px] font-black text-white uppercase tracking-widest">{member.zone}</span>
                </div>
              </div>

              {/* CONTENT AREA */}
              <div className="p-8 space-y-6">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-2xl font-black text-secondary-900 dark:text-white uppercase tracking-tighter">
                      {member.name}
                    </h3>
                    <ShieldCheck className="text-brand-500" size={20} />
                  </div>
                  <p className="text-brand-600 dark:text-brand-400 font-mono text-[10px] font-bold uppercase tracking-widest">
                    {member.role} // {member.exp}
                  </p>
                </div>

                {/* SKILL BARS */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[9px] font-black uppercase text-secondary-400 tracking-widest">
                    <span>Expertise Proficiency</span>
                    <span className="text-secondary-900 dark:text-white">{member.specialty}</span>
                  </div>
                  <div className="h-[4px] w-full bg-secondary-100 dark:bg-secondary-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-brand-400" 
                    />
                  </div>
                </div>

                {/* FOOTER METADATA */}
                <div className="pt-6 border-t border-secondary-100 dark:border-white/5 flex justify-between items-center">
                  <span className="text-[10px] font-mono text-secondary-400">{member.id}</span>
                  <div className="flex gap-2">
                    <Zap size={14} className="text-secondary-300 dark:text-secondary-600" />
                    <Wrench size={14} className="text-secondary-300 dark:text-secondary-600" />
                    <Award size={14} className="text-secondary-300 dark:text-secondary-600" />
                  </div>
                </div>
              </div>
            </CardMolecule>
          ))}
        </div>
      </div>
    </section>
  )
}