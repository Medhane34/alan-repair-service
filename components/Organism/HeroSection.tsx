'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Breadcrumbs, BreadcrumbItem } from "@heroui/breadcrumbs"

// Atoms & Molecules
import ButtonAtom from '../Atoms/ButtonAtoms'
import HeadingAtom from '../Atoms/HeadingAtom'

// Motion Variants (Used only for non-critical elements)
import { staggerContainer as staggerVariants, slideUp, fadeVariants, scaleVariants } from '@/lib/motion'

interface HeroCTA {
    label: string
    href: string
    variant: "primary" | "secondary" | "outline" | "emergency"
    icon?: React.ReactNode
}

interface HeroOrganismProps {
    title: string
    highlight: string
    description: string
    primaryCTA: HeroCTA
    secondaryCTA?: HeroCTA
    imageSrc: string
    imageAlt: string
    showBreadcrumbs?: boolean
    breadcrumbs?: { label: string, href: string }[]
    trustSignals?: { icon: React.ReactNode, text: string }[]
    className?: string
}

export default function HeroOrganism({
    title,
    highlight,
    description,
    primaryCTA,
    secondaryCTA,
    imageSrc,
    imageAlt,
    showBreadcrumbs = false,
    breadcrumbs = [],
    trustSignals = [],
    className = ""
}: HeroOrganismProps) {
    return (
        <section className={`relative overflow-hidden transition-colors duration-500 bg-white dark:bg-secondary-800 
            pt-32 xs:pt-36 sm:pt-40 md:pt-44 lg:pt-48 xl:pt-52 2xl:pt-60 pb-20 ${className}`}>
            
            {/* Background Texture */}
            <div className="absolute inset-0 z-0 opacity-[0.05] dark:opacity-[0.07] pointer-events-none" 
                 style={{ 
                    backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', 
                    backgroundSize: '32px 32px' 
                 }} 
            />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    {/* LEFT COLUMN: CONTENT (60%) */}
                    <div className="lg:col-span-7 space-y-8">
                        
                        {/* Instant Paint Breadcrumbs */}
                        {showBreadcrumbs && breadcrumbs.length > 0 && (
                            <div className="animate-lcp-safe [animation-delay:100ms]">
                                <Breadcrumbs variant="light" className="font-heading">
                                    {breadcrumbs.map((b, i) => (
                                        <BreadcrumbItem key={i} href={b.href} className="text-secondary-500 dark:text-secondary-300">
                                            {b.label}
                                        </BreadcrumbItem>
                                    ))}
                                </Breadcrumbs>
                            </div>
                        )}

                        {/* CRITICAL PERFORMANCE AREA: CSS-ONLY ANIMATION */}
                        <div className="space-y-4 animate-lcp-safe [animation-delay:200ms]">
                            <HeadingAtom 
                                as="h1"
                                variant="hero"
                                size="xl"
                                title={title}
                                highlight={highlight}
                            />
                            <p className="text-secondary-600 dark:text-secondary-300 text-lg md:text-xl max-w-2xl leading-relaxed">
                                {description}
                            </p>
                        </div>

                        {/* Secondary Elements: Motion is safe here */}
                        <motion.div 
                            initial="hidden"
                            animate="visible"
                            variants={slideUp}
                            className="flex flex-wrap gap-4"
                        >
                            <ButtonAtom 
                                variant={primaryCTA.variant} 
                                size="lg" 
                                icon={primaryCTA.icon}
                                shimmer
                                href={primaryCTA.href}
                            >
                                {primaryCTA.label}
                            </ButtonAtom>
                            
                            {secondaryCTA && (
                                <ButtonAtom 
                                    variant={secondaryCTA.variant} 
                                    size="lg"
                                    icon={secondaryCTA.icon}
                                    href={secondaryCTA.href}
                                >
                                    {secondaryCTA.label}
                                </ButtonAtom>
                            )}
                        </motion.div>

                        {/* Trust Signals */}
                        {trustSignals.length > 0 && (
                            <motion.div 
                                initial="hidden"
                                animate="visible"
                                variants={slideUp}
                                className="pt-8 border-t border-secondary-100 dark:border-secondary-700 flex flex-wrap gap-8"
                            >
                                {trustSignals.map((signal, index) => (
                                    <div key={index} className="flex items-center gap-3 text-secondary-500 dark:text-secondary-400 font-heading text-sm font-bold uppercase tracking-wider">
                                        <span className="text-brand-500 dark:text-brand-400">{signal.icon}</span>
                                        {signal.text}
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </div>

                    {/* RIGHT COLUMN: VISUAL (40%) */}
                    <div className="lg:col-span-5 relative">
                        {/* Decorative Frame */}
                        <div className="absolute -top-4 -right-4 w-full h-full border-2 border-brand-400 dark:border-brand-500 rounded-handy -z-10 hidden md:block" />
                        
                        <div className="relative aspect-square md:aspect-[4/5] lg:aspect-square rounded-handy overflow-hidden shadow-2xl border-4 border-white dark:border-secondary-700">
                            <Image
                                src={imageSrc}
                                alt={imageAlt}
                                fill
                                priority
                                className="object-cover"
                            />
                        </div>

                        {/* Experience Badge - Still using motion as it is a secondary floating element */}
                        <motion.div 
                            initial="hidden"
                            animate="visible"
                            variants={fadeVariants}
                            className="absolute -bottom-6 -left-6 p-6 rounded-handy border-b-4 shadow-industrial hidden md:block transition-colors duration-500
                                bg-secondary-800 dark:bg-brand-400 
                                border-secondary-900 dark:border-brand-600 
                                text-white dark:text-secondary-900"
                        >
                            <div className="text-brand-400 dark:text-secondary-800 text-3xl font-black">15+</div>
                            <div className="text-xs uppercase font-black tracking-tighter opacity-90">
                                Years Serving<br/>The Community
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}