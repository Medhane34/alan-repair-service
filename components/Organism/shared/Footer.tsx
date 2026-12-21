'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Shield } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'

const NAVIGATION = {
  main: [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Areas We Serve', href: '/areas' },
    { name: 'Contact Us', href: '/contact' },
  ],
  services: [
    { name: 'General Maintenance', href: '/services#general' },
    { name: 'Electrical Expert', href: '/services#electrical' },
    { name: 'Plumbing', href: '/services#plumbing' },
    { name: 'Heating & Cooling Systems', href: '/services#smart' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
  ]
}

export default function FooterOrganism() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary-950 text-white pt-20 pb-10 border-t-4 border-brand-400">
      <div className="container mx-auto px-4">
        
        {/* FOOTER UPPER: CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 pb-16 border-b border-white/5">
            <div>
                <HeadingAtom variant="default" size="lg" title="Ready to fix it right?" className="text-white" />
                <p className="text-secondary-400 mt-4 max-w-md">
                    Don't settle for "good enough." Get industrial-grade craftsmanship for your home today.
                </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-6 lg:justify-end">
                <a href="tel:18005550199" className="flex items-center gap-4 group">
                    <div className="p-4 bg-brand-400 rounded-full text-secondary-900 group-hover:scale-110 transition-transform">
                        <Phone size={24} fill="currentColor" />
                    </div>
                    <div>
                        <span className="block text-[10px] font-black uppercase tracking-widest text-brand-400">Call Dispatch</span>
                        <span className="text-2xl font-black">+1 (614) 316-0209</span>
                    </div>
                </a>
            </div>
        </div>

        {/* FOOTER MAIN: LINKS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1: Brand */}
          <div className="space-y-6">
             <div className="text-2xl font-black tracking-tighter italic">
                Alan<span className="text-brand-400">Repair Service</span>
             </div>
             <p className="text-sm text-secondary-400 leading-relaxed">
                Premium home maintenance and industrial-grade repairs for modern homeowners who value durability and precision.
             </p>
             <div className="flex gap-4">
                {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                    <Link key={i} href="#" className="p-2 bg-white/5 rounded-md hover:bg-brand-400 hover:text-secondary-900 transition-colors">
                        <Icon size={18} />
                    </Link>
                ))}
             </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-400 block mb-6">Navigation</span>
            <ul className="space-y-4">
              {NAVIGATION.main.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-secondary-300 hover:text-white hover:translate-x-1 inline-block transition-all">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-400 block mb-6">Expertise</span>
            <ul className="space-y-4">
              {NAVIGATION.services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-secondary-300 hover:text-white hover:translate-x-1 inline-block transition-all">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact/Areas */}
          <div className="space-y-6">
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-400 block mb-6">Contact</span>
            <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-secondary-300">
                    <MapPin size={18} className="text-brand-400 shrink-0" />
                    <span>841 South  Yearling rd<br/> Columbus oh 43213</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-secondary-300">
                    <Mail size={18} className="text-brand-400 shrink-0" />
                    <span>alanrepair24@gmail.com</span>
                </li>
            </ul>
          </div>

        </div>

        {/* FOOTER BOTTOM: LEGAL */}
<div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
    <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-secondary-500 text-[10px] font-bold uppercase tracking-widest">
        <div className="flex items-center gap-2">
            <Shield size={14} />
            <span>&copy; {currentYear} HandyPro Industrial. All Rights Reserved.</span>
        </div>
        
        {/* Option 1: Digital Inspector Branding */}
        <span className="hidden md:block text-white/10">|</span>
        
        <Link 
            href="https://aligoo-digital.agency/" 
            target="_blank"
            className="flex items-center gap-1.5 hover:text-brand-400 transition-colors group"
        >
            <span className="p-1 bg-white/5 rounded group-hover:bg-brand-400/10 transition-colors">
                <svg 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="3" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="w-3 h-3"
                >
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                </svg>
            </span>
            <span>Web Design by Aligoo</span>
        </Link>
    </div>

    <div className="flex gap-8">
        {NAVIGATION.legal.map((item) => (
            <Link key={item.name} href={item.href} className="text-[10px] font-bold text-secondary-500 hover:text-brand-400 uppercase tracking-widest">
                {item.name}
            </Link>
        ))}
    </div>
</div>
      </div>
    </footer>
  )
}