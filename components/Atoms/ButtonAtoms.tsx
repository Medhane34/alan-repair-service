'use client'

import React from 'react'
import Link from 'next/link'
import { motion, HTMLMotionProps } from 'framer-motion'
import { Loader2 } from 'lucide-react' 
import { tv, type VariantProps } from 'tailwind-variants'

/**
 * Industrial Sturdy Button Variants
 */
const buttonVariants = tv({
    base: [
        'relative rounded-handy font-heading font-bold transition-all overflow-hidden',
        'flex items-center justify-center gap-2 group',
        'disabled:opacity-50 disabled:pointer-events-none active:translate-y-[2px] active:border-b-0',
        'select-none cursor-pointer'
    ],
    variants: {
        variant: {
            primary: [
                'bg-brand-400 text-secondary-800 border-b-4 border-brand-600',
                'hover:bg-brand-300 hover:border-brand-500 shadow-industrial'
            ],
            secondary: [
                'bg-secondary-700 text-white border-b-4 border-secondary-900',
                'hover:bg-secondary-600 hover:border-secondary-800 shadow-industrial'
            ],
            outline: [
                'bg-transparent border-2 border-secondary-700 text-secondary-700',
                'hover:bg-secondary-50 active:translate-y-0 active:bg-secondary-100'
            ],
            ghost: [
                'bg-transparent text-secondary-700 hover:bg-secondary-50 active:translate-y-0',
                'border-none shadow-none'
            ],
            emergency: [
                'bg-danger text-white border-b-4 border-red-800',
                'hover:bg-red-500 hover:border-red-700 animate-emergency-pulse uppercase tracking-wider'
            ],
        },
        size: {
            sm: 'px-4 py-1.5 text-sm h-9',
            md: 'px-6 py-2.5 text-base h-12',
            lg: 'px-8 py-3.5 text-lg h-14',
            xl: 'px-12 py-5 text-xl h-18',
        },
        fullWidth: {
            true: 'w-full',
        }
    },
    defaultVariants: {
        variant: 'primary',
        size: 'md',
        fullWidth: false,
    }
})

type ButtonVariants = VariantProps<typeof buttonVariants>

// Create a motion-enhanced version of the Next.js Link
const MotionLink = motion(Link)

interface ButtonAtomProps extends Omit<HTMLMotionProps<"button">, "className">, ButtonVariants {
    icon?: React.ReactNode
    iconPosition?: "left" | "right"
    isLoading?: boolean
    shimmer?: boolean
    className?: string
    children: React.ReactNode
    href?: string      // Added href support
    target?: string    // Added target support (e.g., _blank)
}

export default function ButtonAtom({
    variant,
    size,
    fullWidth,
    icon,
    iconPosition = "left",
    isLoading = false,
    shimmer = false,
    className,
    children,
    disabled,
    href,
    target,
    ...props
}: ButtonAtomProps) {
    
    // Define the shared styles and common children logic
    const commonClass = buttonVariants({ variant, size, fullWidth, className })
    
    const content = (
        <>
            {/* Shimmer Effect */}
            {shimmer && !isLoading && !disabled && (
                <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: "200%" }}
                    transition={{ 
                        duration: 1.5, 
                        repeat: Infinity, 
                        repeatDelay: 2, 
                        ease: "easeInOut" 
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 z-0 pointer-events-none"
                />
            )}

            {/* Content Wrapper */}
            <span className="relative z-10 flex items-center justify-center gap-2 pointer-events-none">
                {isLoading && (
                    <Loader2 className="w-5 h-5 animate-spin" />
                )}

                {!isLoading && icon && iconPosition === "left" && (
                    <span className="flex-shrink-0 transition-transform group-hover:scale-110">{icon}</span>
                )}

                <span className="whitespace-nowrap">{children}</span>

                {!isLoading && icon && iconPosition === "right" && (
                    <span className="flex-shrink-0 transition-transform group-hover:translate-x-1">{icon}</span>
                )}
            </span>
        </>
    )

    // Render as MotionLink if href is provided, otherwise render as motion.button
    if (href) {
        return (
            <MotionLink
                href={href}
                target={target}
                className={commonClass}
                whileHover={{ scale: 1.01 }}
                {...(props as any)} // Cast props to any to avoid conflict between Link and Button props
            >
                {content}
            </MotionLink>
        )
    }

    return (
        <motion.button
            whileHover={{ scale: 1.01 }}
            disabled={disabled || isLoading}
            className={commonClass}
            {...props}
        >
            {content}
        </motion.button>
    )
}