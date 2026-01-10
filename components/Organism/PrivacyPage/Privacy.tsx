'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Lock, EyeOff, Database, Trash2 } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'

const POLICY_SECTIONS = [
  {
    id: "SEC-01",
    title: "Data Acquisition",
    icon: Database,
    content: "We collect property-specific telemetry including structural photos, GPS coordinates for dispatch, and contact identifiers required for service deployment."
  },
  {
    id: "SEC-02",
    title: "Encryption Standards",
    icon: Lock,
    content: "All sensitive data is processed via 256-bit SSL encryption. Property blueprints and site records are stored in isolated, secure server environments."
  },
  {
    id: "SEC-03",
    title: "Zero-Sharing Policy",
    icon: EyeOff,
    content: "HandyPro operates a strict no-sale policy. Your data is never traded to third-party marketing entities or unverified contractors."
  },
  {
    id: "SEC-04",
    title: "Retention & Deletion",
    icon: Trash2,
    content: "You maintain the right to request a full 'Data Purge.' Upon request, all property history and personal identifiers will be scrubbed from our active registry."
  }
]

export default function PrivacyPolicyOrganism() {
  return (
    <section className="py-24 bg-white dark:bg-secondary-950 transition-colors">
      <div className="container mx-auto px-4">
        
        <div className="max-w-5xl mx-auto">
          {/* HEADER BLOCK */}
          <div className="border-b-4 border-secondary-900 dark:border-brand-400 pb-12 mb-16">
            <div className="flex items-center gap-3 text-brand-600 dark:text-brand-400 font-mono text-[10px] font-bold uppercase tracking-widest mb-4">
              <ShieldCheck size={18} />
              Protocol ID: HP-PRIVACY-2026
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-secondary-900 dark:text-white uppercase tracking-tighter mb-6">
                Privacy <br/> Policy
            </h1>
            <p className="text-secondary-500 font-mono text-xs uppercase tracking-widest">
                Last Revision: January 10, 2026 // Version 4.2
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* LEFT: THE CONTENT */}
            <div className="lg:col-span-8 space-y-16">
              {POLICY_SECTIONS.map((section) => (
                <motion.div 
                    key={section.id} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="group"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs font-mono font-bold text-brand-500">{section.id}</span>
                    <h2 className="text-2xl font-black text-secondary-900 dark:text-white uppercase tracking-tight">
                        {section.title}
                    </h2>
                  </div>
                  <div className="pl-10 border-l border-secondary-100 dark:border-white/10">
                    <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed font-medium">
                        {section.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* RIGHT: THE SUMMARY SIDEBAR */}
            <div className="lg:col-span-4">
              <div className="sticky top-32 p-8 bg-secondary-50 dark:bg-secondary-900 border border-secondary-200 dark:border-white/5 rounded-sm">
                <h4 className="text-xs font-black text-secondary-900 dark:text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                    <div className="w-2 h-2 bg-brand-500 rounded-full" />
                    Plain Language Summary
                </h4>
                <ul className="space-y-4">
                    {[
                        "We don't sell your data.",
                        "Encryption is active 24/7.",
                        "Site photos are for record-keeping only.",
                        "You can delete your account anytime."
                    ].map((item, i) => (
                        <li key={i} className="flex gap-3 text-xs font-bold text-secondary-500 dark:text-secondary-400 uppercase tracking-tight">
                            <span className="text-brand-500">0{i+1}.</span>
                            {item}
                        </li>
                    ))}
                </ul>
                <button className="w-full mt-10 py-4 bg-secondary-900 dark:bg-white text-white dark:text-secondary-900 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-500 transition-colors">
                    Download Official PDF
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}