'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Slider } from "@heroui/slider"
import { HardHat, ChevronRight, ChevronLeft, Clock } from 'lucide-react'

// Atoms & Molecules
import HeadingAtom from '@/components/Atoms/HeadingAtom'
import CardMolecule from '@/components/Molecules/CardMolecules'
import { slideUp } from '@/lib/motion'

const PROJECTS = [
  {
    id: 'PRJ-101',
    title: "Plumbing Installation",
    location: "Ohio, Columbus",
    duration: "4.2 Hours",
    complexity: "Medium",
    before: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070", // Example replacement
    after: "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=2127",
    specs: ["Copper Repiping", "PEX Manifold", "Pressure Testing"]
  },
  {
    id: 'PRJ-102',
    title: "Kitchen Electrical Overhaul",
    location: "Ohio, Columbus",
    duration: "6.5 Hours",
    complexity: "High",
    before: "/gallery/kitchen-before.jpg",
    after: "/gallery/kitchen-after.jpg",
    specs: ["UL-Listed Conduit", "Lutron Dimmers", "Panel Balance"]
  },
  
]

export default function ProjectGalleryOrganism() {
  const [sliderValue, setSliderValue] = useState(50);
  const [activeIndex, setActiveIndex] = useState(0);
  
  const activeProject = PROJECTS[activeIndex];

  // Navigation Handlers
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    setSliderValue(50); // Reset slider on change
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
    setSliderValue(50);
  };

  return (
    <section className="py-24 bg-white dark:bg-secondary-900 transition-colors">
      <div className="container mx-auto px-4">
        
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          variants={slideUp}
          className="mb-16"
        >
          <HeadingAtom 
            variant="section" 
            title="Field Inspection Logs" 
            highlight="BEFORE & AFTER" 
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: THE INTERACTIVE SLIDER */}
          <motion.div variants={slideUp} className="lg:col-span-8 space-y-6">
            <div className="relative aspect-video rounded-handy overflow-hidden border-4 border-secondary-100 dark:border-secondary-800 shadow-industrial bg-secondary-200">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 w-full h-full"
                >
                  {/* Before Image */}
                  <img 
                    src={activeProject.before} 
                    alt="Before" 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  
                  {/* After Image (Controlled by Slider) */}
                  <div 
                    className="absolute inset-0 w-full h-full object-cover z-10"
                    style={{ 
                        clipPath: `inset(0 0 0 ${sliderValue}%)`,
                        transition: 'none' // Remove CSS transition to keep slider snappy
                    }}
                  >
                    <img 
                      src={activeProject.after} 
                      alt="After" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Static Labels */}
              <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-secondary-900/80 backdrop-blur-md text-white text-[10px] font-black uppercase rounded border border-white/20">
                BEFORE
              </div>
              <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-brand-400 text-secondary-900 text-[10px] font-black uppercase rounded shadow-lg">
                AFTER
              </div>
            </div>

            {/* HeroUI Slider Controller */}
            <div className="px-6 py-8 bg-secondary-50 dark:bg-secondary-800/50 rounded-handy border border-secondary-100 dark:border-white/5 shadow-inner">
                <Slider 
                    step={1}
                    maxValue={100} 
                    minValue={0} 
                    defaultValue={50}
                    value={sliderValue} 
                    onChange={(value) => setSliderValue(value as number)}
                    className="max-w-full"
                    color="warning"
                    label="DRAG TO INSPECT TRANSFORMATION"
                    classNames={{
                        base: "gap-4",
                        label: "text-[11px] font-black uppercase tracking-[0.2em] text-secondary-500 dark:text-secondary-400 mb-6",
                        thumb: "w-10 h-10 bg-brand-400 border-[6px] border-secondary-900 shadow-2xl cursor-grab active:cursor-grabbing after:w-1 after:h-4 after:bg-secondary-900/40 after:rounded-full",
                        track: "h-3 bg-secondary-200 dark:bg-secondary-700",
                        filler: "bg-brand-400"
                    }}
                />
            </div>
          </motion.div>

          {/* RIGHT: THE WORK LOG */}
          <motion.div variants={slideUp} className="lg:col-span-4 h-full">
            <CardMolecule variant="spotlight" className="h-full border-2 border-brand-400/20 flex flex-col justify-between p-8">
                <div className="space-y-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="text-brand-500 font-mono text-xs font-bold tracking-widest">{activeProject.id}</span>
                            <h3 className="text-2xl font-black text-white mt-1 leading-tight">{activeProject.title}</h3>
                            <p className="text-secondary-400 text-sm mt-2 font-medium">{activeProject.location}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-6 border-y border-white/10">
                        <div className="space-y-1">
                            <span className="text-[10px] font-black text-secondary-500 uppercase tracking-tighter flex items-center gap-1.5">
                                <Clock size={12} className="text-brand-400" /> Duration
                            </span>
                            <p className="text-sm font-bold text-white">{activeProject.duration}</p>
                        </div>
                        <div className="space-y-1">
                            <span className="text-[10px] font-black text-secondary-500 uppercase tracking-tighter flex items-center gap-1.5">
                                <HardHat size={12} className="text-brand-400" /> Complexity
                            </span>
                            <p className="text-sm font-bold text-brand-400 uppercase">{activeProject.complexity}</p>
                        </div>
                    </div>

                    <div>
                        <span className="text-[10px] font-black text-secondary-500 uppercase tracking-widest block mb-4">Field Notes & Materials</span>
                        <ul className="space-y-3">
                            {activeProject.specs.map(spec => (
                                <li key={spec} className="flex items-center gap-3 text-sm text-secondary-300 font-medium">
                                    <div className="w-2 h-2 bg-brand-400 rounded-sm rotate-45" />
                                    {spec}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="pt-8 flex gap-3">
                    <button 
                        onClick={handlePrev}
                        className="flex-1 flex justify-center p-4 bg-secondary-800 hover:bg-brand-400 hover:text-secondary-900 transition-all rounded-handy text-white border border-white/5 active:scale-95"
                    >
                        <ChevronLeft size={24} strokeWidth={3} />
                    </button>
                    <button 
                        onClick={handleNext}
                        className="flex-1 flex justify-center p-4 bg-secondary-800 hover:bg-brand-400 hover:text-secondary-900 transition-all rounded-handy text-white border border-white/5 active:scale-95"
                    >
                        <ChevronRight size={24} strokeWidth={3} />
                    </button>
                </div>
            </CardMolecule>
          </motion.div>
        </div>
      </div>
    </section>
  )
}