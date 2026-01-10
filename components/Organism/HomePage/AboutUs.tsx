'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

// Animated Icons
import { ShieldCheckIcon } from '@/components/ui/shield-check'

// Atoms & Molecules

// Motion Variants from /lib
import { 
    staggerContainer as staggerVariants, 
    slideUp, 
    scaleVariants, 
    fadeVariants,
    counterVariants 
} from '@/lib/motion'
import ButtonAtom from '@/components/Atoms/ButtonAtoms'
import HeadingAtom from '@/components/Atoms/HeadingAtom'
import { SettingsIcon } from '@/components/ui/settings'
import { MapPinIcon } from '@/components/ui/map-pin'
import { CircleCheckIcon } from '@/components/ui/circle-check'
import { WrenchIcon } from '@/components/ui/wrench'
import { MagnetIcon } from 'lucide-react'

interface AboutOrganismProps {
    title: string
    highlight: string
    content: string
    imageSrc: string
    experienceYears: number
    className?: string
}

export default function AboutOrganism({
    title,
    highlight,
    content,
    imageSrc,
    experienceYears,
    className = ""
}: AboutOrganismProps) {
    return (
        <section className={`py-24 transition-colors duration-500 bg-surface-off dark:bg-secondary-900 ${className}`}>
            <div className="container mx-auto px-4">
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerVariants}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
                >
                    {/* LEFT COLUMN: VISUAL (40%) */}
                    <motion.div 
                        variants={scaleVariants}
                        className="lg:col-span-5 relative order-2 lg:order-1"
                    >
                        <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-brand-400 dark:border-brand-500 rounded-handy -z-10 hidden md:block" />
                        
                        <div className="relative aspect-[4/5] rounded-handy overflow-hidden shadow-2xl border-4 border-white dark:border-secondary-800">
                            <Image
                                src={imageSrc}
                                alt="Our Professional Team"
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Floating Experience Counter */}
                        <motion.div 
                            variants={fadeVariants}
                            className="absolute -top-6 -right-6 p-6 rounded-handy border-b-4 shadow-industrial bg-secondary-800 dark:bg-brand-400 border-secondary-900 dark:border-brand-600 text-white dark:text-secondary-900 min-w-[160px]"
                        >
                            <motion.div 
                                variants={counterVariants}
                                className="text-brand-400 dark:text-secondary-800 text-4xl font-black flex items-baseline"
                            >
                                {experienceYears}<span className="text-xl ml-1">+</span>
                            </motion.div>
                            <div className="text-xs uppercase font-black tracking-tight leading-tight mt-1 opacity-90">
                                Years of Reliable<br/>Service in Texas
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* RIGHT COLUMN: CONTENT (60%) */}
                    <div className="lg:col-span-7 space-y-8 order-1 lg:order-2">
                        <motion.div variants={slideUp} className="space-y-4">
                            <HeadingAtom 
                                variant="section" 
                                title={title} 
                                highlight={highlight} 
                                size="lg"
                            />
                            <p className="text-secondary-600 dark:text-secondary-300 text-lg leading-relaxed">
                                {content}
                            </p>
                        </motion.div>

                        {/* Value Points - Animated Stencil Style */}
                        <motion.div 
                            variants={slideUp}
                            className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4"
                        >
                            {[
                                { 
                                    icon: <ShieldCheckIcon size={20}  />, 
                                    text: "Fully Licensed & Insured" 
                                },
                                { 
                                    icon: <SettingsIcon size={20}  />, 
                                    text: "Professional Grade Equipment" 
                                },
                                { 

                                    icon: <MapPinIcon size={20} />, 
                                    text: "Locally Owned & Operated" 
                                },
                                { 
                                    icon: <CircleCheckIcon size={20} />, 
                                    text: "Clean Jobsite Guarantee" 
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="group flex items-center gap-3 p-4 rounded-handy border border-secondary-100 dark:border-secondary-700 bg-white/50 dark:bg-secondary-800/50 hover:border-brand-400 transition-colors">
                                    <span className="text-brand-500 dark:text-brand-400 transition-transform group-hover:scale-110">
                                        {item.icon}
                                    </span>
                                    <span className="font-heading font-bold text-sm text-secondary-700 dark:text-secondary-200 uppercase tracking-wide">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </motion.div>

                        <motion.div variants={slideUp} className="pt-6">
                            <ButtonAtom 
                                variant="primary" 
                                icon={<MagnetIcon size={18}  />}
                            >
                                Read Our Full Story
                            </ButtonAtom>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}