'use client'

import React, { MouseEvent } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { tv, type VariantProps } from 'tailwind-variants'

const cardVariants = tv({
    base: 'relative rounded-handy overflow-hidden transition-all duration-300 border-2',
    variants: {
        variant: {
            // Option 1: Solid Industrial Panel
            default: 'bg-white border-secondary-100 shadow-card hover:shadow-industrial hover:-translate-y-1 hover:border-brand-400',
            
            // Option 2: Safety Spotlight (Works great in Dark Mode)
            spotlight: 'bg-secondary-800 border-secondary-700 text-white',
            
            // Option 3: High-Visibility / Emergency
            featured: 'bg-brand-50 border-brand-400 shadow-industrial scale-[1.01]',
        },
        padding: {
            none: 'p-0',
            sm: 'p-4',
            md: 'p-6',
            lg: 'p-8',
        }
    },
    defaultVariants: {
        variant: 'default',
        padding: 'md',
    }
})

type CardVariants = VariantProps<typeof cardVariants>

interface CardMoleculeProps extends CardVariants {
    children: React.ReactNode
    className?: string
    onClick?: () => void
}

export default function CardMolecule({
    variant,
    padding,
    children,
    className,
    onClick,
}: CardMoleculeProps) {
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
        if (variant !== 'spotlight') return

        const { left, top } = e.currentTarget.getBoundingClientRect()
        mouseX.set(e.clientX - left)
        mouseY.set(e.clientY - top)
    }

    const isSpotlight = variant === 'spotlight'

    return (
        <motion.div
            className={cardVariants({ variant, padding, className }) + ' group'}
            onMouseMove={handleMouseMove}
            onClick={onClick}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileTap={onClick ? { scale: 0.98 } : {}}
        >
            {/* Spotlight Background Effect (Safety Yellow Glow) */}
            {isSpotlight && (
                <>
                    <motion.div
                        className="pointer-events-none absolute -inset-px rounded-handy opacity-0 transition duration-300 group-hover:opacity-100"
                        style={{
                            background: useMotionTemplate`
                                radial-gradient(
                                    400px circle at ${mouseX}px ${mouseY}px,
                                    rgba(251, 191, 36, 0.15),
                                    transparent 80%
                                )
                            `,
                        }}
                    />
                    <motion.div
                        className="pointer-events-none absolute -inset-px rounded-handy opacity-0 transition duration-300 group-hover:opacity-100"
                        style={{
                            background: useMotionTemplate`
                                radial-gradient(
                                    400px circle at ${mouseX}px ${mouseY}px,
                                    rgba(251, 191, 36, 0.3),
                                    transparent 80%
                                )
                            `,
                        }}
                    />
                </>
            )}

            {/* Content Wrapper */}
            <div className="relative z-20 h-full flex flex-col">
                {children}
            </div>
        </motion.div>
    )
}