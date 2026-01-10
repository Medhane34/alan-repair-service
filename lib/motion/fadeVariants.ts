// lib/motions/fadeVariants.ts
import { Variants } from "framer-motion";

/**
 * Simple fade-in (used for sections, paragraphs, images…).
 *
 * Rename `initial` → any name you like.
 */
export const fadeVariants: Variants = {
 hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
} as const;
