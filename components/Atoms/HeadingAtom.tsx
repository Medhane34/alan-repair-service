'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { tv, type VariantProps } from 'tailwind-variants'

const headingVariants = tv({
    base: 'font-heading leading-tight tracking-tight text-secondary-800',
    variants: {
        variant: {
            // Option 1: High-Vis Marker (For Heroes)
            hero: 'text-secondary-800 dark:text-secondary-300 font-black',
            // Option 2: Precision Stencil (For Section Titles)
            section: 'text-secondary-700 font-bold uppercase tracking-wide',
            // Option 3: Trust Stack (Default/Subsections)
            default: 'text-secondary-700 font-semibold',
        },
        size: {
            sm: 'text-xl md:text-2xl',
            md: 'text-2xl md:text-3xl',
            lg: 'text-3xl md:text-4xl',
            xl: 'text-4xl md:text-5xl lg:text-hero',
            '2xl': 'text-5xl md:text-6xl lg:text-7xl',
        },
        align: {
            left: 'text-left',
            center: 'text-center flex flex-col items-center',
            right: 'text-right',
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'md',
        align: 'left',
    }
})

type HeadingVariants = VariantProps<typeof headingVariants>

interface HeadingAtomProps extends HeadingVariants {
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    title: string
    highlight?: string
    className?: string
}

export default function HeadingAtom({
    as: Component = 'h2',
    variant,
    size,
    align,
    title,
    highlight,
    className,
}: HeadingAtomProps) {

    // Logic for Option 1 (Hero Marker)
    if (variant === 'hero' && highlight) {
        return (
            <Component className={headingVariants({ variant, size, align, className })}>
                {title}{' '}
                <span className="relative inline-block whitespace-nowrap">
                    <span className="relative z-10">{highlight}</span>
                    <motion.span 
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                        className="absolute bottom-1 left-0 h-[35%] bg-brand-400 -z-0"
                    />
                </span>
            </Component>
        )
    }

    // Logic for Option 2 (Technical Stencil)
    if (variant === 'section' && highlight) {
        return (
            <Component className={headingVariants({ variant, size, align, className })}>
                <span className="block text-brand-600 text-sm font-black tracking-[0.2em] mb-2">
                    {highlight}
                </span>
                {title}
            </Component>
        )
    }

    return (
        <Component className={headingVariants({ variant, size, align, className })}>
            {title}
            {highlight && <span className="text-brand-500"> {highlight}</span>}
        </Component>
    )
}