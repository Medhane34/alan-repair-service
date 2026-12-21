'use client'

import React, { useState, useEffect, Fragment } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'

// Atoms & Components
import ButtonAtom from '@/components/Atoms/ButtonAtoms'
import { ThemeSwitch } from '@/components/theme-switch'
import Image from 'next/image'
// Assuming ThemeSwitcher is already built as per your instruction


const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services', hasDropdown: false }, // Set to true if dropdown implemented
  { name: 'Areas', href: '/areas' },
]

export default function NavbarOrganism() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // 1. Scroll Logic
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
          isScrolled 
            ? 'py-3 bg-white/80 dark:bg-secondary-900/80 backdrop-blur-md border-b-2 border-brand-400 shadow-lg' 
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2 group">
            {/* <div className="w-10 h-10 bg-brand-400 flex items-center justify-center rounded-sm rotate-3 group-hover:rotate-0 transition-transform">
               <span className="font-black text-secondary-900 text-xl">H</span>
            </div>
            <span className={`text-2xl font-black tracking-tighter uppercase ${isScrolled || 'dark' ? 'text-white' : 'text-secondary-900'} dark:text-white`}>
                Handy<span className="text-brand-400">Pro</span>
            </span> */}
            <div className="relative w-48 h-12 md:w-56 md:h-14 transition-transform duration-300 group-hover:scale-105">
               <Image 
                 src="/alanlogo.png" // Update with your actual path
                 alt="Alan Repair Service Logo"
                 fill
                 className="object-contain block dark:hidden"
                 priority
               />
               <Image 
                 src="/alanlogo.png" // Update with your actual path for dark mode
                 alt="Alan Repair Service Logo"
                 fill
                 className="object-contain hidden dark:block"
                 priority
               />
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className={`text-[11px] font-black uppercase tracking-widest transition-colors flex items-center gap-1 group ${
                      isScrolled ? 'text-secondary-600 dark:text-secondary-300' : 'text-secondary-700 dark:text-white'
                    } hover:text-brand-500`}
                  >
                    {link.name}
                    {link.hasDropdown && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="h-6 w-px bg-secondary-200 dark:bg-white/10 mx-2" />

            <div className="flex items-center gap-4">
              <ThemeSwitch /> {/* Theme Toggle Component */}
              <ButtonAtom variant="primary" size="sm" className="hidden xl:flex">
                Get a Quote
              </ButtonAtom>
              <a href="tel:123" className="p-2 bg-secondary-100 dark:bg-white/5 rounded-full text-brand-500 hover:bg-brand-400 hover:text-secondary-900 transition-colors">
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="lg:hidden flex items-center gap-4">
            <ThemeSwitch />
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 text-secondary-900 dark:text-white"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE MENU DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[110] bg-secondary-900 p-6 flex flex-col justify-between"
          >
            <div className="space-y-12">
              <div className="flex justify-between items-center">
                 <Link href="/" className="flex items-center gap-2 group">
            {/* <div className="w-10 h-10 bg-brand-400 flex items-center justify-center rounded-sm rotate-3 group-hover:rotate-0 transition-transform">
               <span className="font-black text-secondary-900 text-xl">H</span>
            </div>
            <span className={`text-2xl font-black tracking-tighter uppercase ${isScrolled || 'dark' ? 'text-white' : 'text-secondary-900'} dark:text-white`}>
                Handy<span className="text-brand-400">Pro</span>
            </span> */}
            <div className="relative w-48 h-12 md:w-56 md:h-14 transition-transform duration-300 group-hover:scale-105">
               <Image 
                 src="/alanlogo2.png" // Update with your actual path
                 alt="Alan Repair Service Logo"
                 fill
                 className="object-contain block dark:hidden"
                 priority
               />
               <Image 
                 src="/alanlogo.png" // Update with your actual path for dark mode
                 alt="Alan Repair Service Logo"
                 fill
                 className="object-contain hidden dark:block"
                 priority
               />
            </div>
          </Link>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-brand-400 p-2">
                  <X size={32} />
                </button>
              </div>

              <ul className="space-y-6">
                {NAV_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-4xl font-black text-white hover:text-brand-400 transition-colors uppercase"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
               <div className="p-6 bg-white/5 rounded-handy border border-white/10">
                  <span className="text-[10px] font-black text-brand-400 uppercase tracking-widest block mb-2">Immediate Dispatch</span>
                  <a href="tel:123" className="text-2xl font-black text-white flex items-center gap-3">
                    <Phone className="text-brand-400" /> +1 (614) 316-0209
                  </a>
               </div>
               <ButtonAtom variant="primary" fullWidth size="lg">Get Free Quote</ButtonAtom>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}