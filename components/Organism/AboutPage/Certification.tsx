'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, CheckCircle2, FileText, ShieldCheck } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'

const CERTS = [
  {
    authority: "TX Dept. of Licensing",
    license: "Master Electrician #44902",
    status: "Active",
    expiry: "Dec 2026",
    scope: "State-wide Electrical Systems"
  },
  {
    authority: "OSHA Training Institute",
    license: "Safety Standard 30-Hr",
    status: "Active",
    expiry: "N/A",
    scope: "Industrial Hazard Control"
  },
  {
    authority: "City of Austin",
    license: "Certified General Contractor",
    status: "Active",
    expiry: "Oct 2026",
    scope: "Municipal Structural Projects"
  },
  {
    authority: "EPA Environmental",
    license: "608 Technician Certification",
    status: "Active",
    expiry: "Permanent",
    scope: "HVAC & Refrigerant Handling"
  }
]

export default function CertificationsOrganism() {
  return (
    <section className="py-24 bg-secondary-50 dark:bg-secondary-950 transition-colors">
      <div className="container mx-auto px-4">
        
        <div className="mb-12">
          <HeadingAtom 
            variant="section" 
            title="Professional Credentials" 
            highlight="CERTIFICATIONS & LICENSING" 
          />
        </div>

        {/* LEDGER HEADER (Desktop Only) */}
        <div className="hidden md:grid grid-cols-5 gap-4 px-6 py-4 bg-secondary-900 text-brand-400 font-mono text-[10px] uppercase tracking-widest rounded-t-sm">
          <div>Issuing Authority</div>
          <div>License / ID Number</div>
          <div>Status</div>
          <div>Expiration</div>
          <div className="text-right">Scope of Work</div>
        </div>

        {/* LEDGER ROWS */}
        <div className="border border-secondary-200 dark:border-white/5 bg-white dark:bg-secondary-900/50 rounded-b-sm">
          {CERTS.map((cert, index) => (
            <motion.div 
              key={cert.license}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center px-6 py-8 md:py-6 border-b border-secondary-100 dark:border-white/5 hover:bg-brand-400/5 transition-colors group"
            >
              {/* AUTHORITY */}
              <div className="flex items-center gap-3">
                <FileText className="text-secondary-400 group-hover:text-brand-500" size={18} />
                <span className="text-sm font-black text-secondary-900 dark:text-white uppercase tracking-tight">
                    {cert.authority}
                </span>
              </div>

              {/* ID */}
              <div className="text-xs font-mono text-secondary-500 dark:text-secondary-400">
                {cert.license}
              </div>

              {/* STATUS */}
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                <span className="text-[10px] font-black uppercase tracking-widest text-secondary-600 dark:text-secondary-300">
                    {cert.status}
                </span>
              </div>

              {/* EXPIRY */}
              <div className="text-[11px] font-bold text-secondary-400">
                {cert.expiry}
              </div>

              {/* SCOPE & LINK */}
              <div className="flex items-center justify-between md:justify-end gap-4">
                <span className="text-[10px] italic text-secondary-500 dark:text-secondary-500 text-right">
                    {cert.scope}
                </span>
                <button className="p-2 bg-secondary-100 dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400 hover:text-brand-500 transition-colors rounded-sm">
                    <ExternalLink size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* TRUST SIGNATURE */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between p-8 border-2 border-dashed border-secondary-200 dark:border-white/10 rounded-handy">
            <div className="flex items-center gap-4 mb-6 md:mb-0">
                <ShieldCheck size={40} className="text-brand-500" />
                <div>
                    <h4 className="text-lg font-black text-secondary-900 dark:text-white uppercase tracking-tighter">Verified Credentials</h4>
                    <p className="text-xs text-secondary-500">All documentation is updated monthly and verified through state databases.</p>
                </div>
            </div>
            <div className="text-[10px] font-mono text-secondary-400 text-center md:text-right">
                VERIFICATION CODE: <span className="text-secondary-900 dark:text-white font-bold">TX-HP-SECURE-2026</span>
            </div>
        </div>
      </div>
    </section>
  )
}