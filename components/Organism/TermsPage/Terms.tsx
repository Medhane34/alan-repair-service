'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Gavel, Scale, AlertTriangle, FileText, Download } from 'lucide-react'

const TERMS = [
  {
    title: "Service Protocol & Scope",
    content: "HandyPro provides industrial-grade maintenance and repair. Our scope is limited to the systems identified in the 'Project Initiation Log.' Any deviations require a secondary protocol approval."
  },
  {
    title: "The Service Level Agreement (SLA)",
    content: "We guarantee a 24-hour response for standard tickets and a 60-minute 'Active Signal' for emergency subscribers. Failure to meet these windows results in a 10% credit to the dispatch fee."
  },
  {
    title: "Liability & Indemnification",
    content: "Our liability is limited to the total value of the specific service contract. We maintain a $2,000,000 aggregate policy for property damage and professional errors.",
    isAlert: true
  },
  {
    title: "Cancellation & Access",
    content: "Clients must provide safe site access within 30 minutes of technician arrival. Failure to provide access results in a 'Dry Run' fee of $75.00."
  }
]

export default function TermsOfServiceOrganism() {
  return (
    <section className="py-24 bg-white dark:bg-secondary-950 transition-colors">
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 border-b-2 border-secondary-900 dark:border-white/10 pb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-brand-600 dark:text-white-400 font-mono text-[10px] font-black uppercase tracking-[0.3em]">
              <Scale size={16} />
              Operational Governance
            </div>
            <h1 className="text-5xl font-black text-secondary-900 dark:text-white uppercase tracking-tighter">
              Terms of <br/> Service
            </h1>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-mono text-secondary-500 uppercase">Document Ref: TOS-2026-REV1</p>
            <p className="text-xs font-bold text-secondary-900 dark:text-secondary-400">Effective: Jan 10, 2026</p>
          </div>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* MAIN DOCUMENT */}
          <div className="lg:col-span-8 relative border-l-2 border-secondary-100 dark:border-white/5 pl-8 md:pl-12">
            {TERMS.map((term, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                className={`mb-16 ${term.isAlert ? 'p-6 bg-secondary-50 dark:bg-secondary-900 border border-brand-400/30' : ''}`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs font-mono font-black text-brand-500">0{index + 1}.</span>
                  <h3 className={`text-xl font-black uppercase tracking-tight ${term.isAlert ? 'text-brand-600 dark:text-brand-400' : 'text-secondary-900 dark:text-white'}`}>
                    {term.title}
                  </h3>
                </div>
                <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed font-medium">
                  {term.content}
                </p>
                {term.isAlert && (
                  <div className="mt-4 flex items-center gap-2 text-[10px] font-black text-brand-600 uppercase">
                    <AlertTriangle size={14} /> Critical Liability Clause
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* SIDEBAR TOOLS */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="p-8 bg-secondary-900 text-white rounded-sm">
              <Gavel className="text-brand-400 mb-4" size={32} />
              <h4 className="text-lg font-black uppercase tracking-tight mb-4">Legal Summary</h4>
              <p className="text-xs text-secondary-400 leading-relaxed mb-6">
                By engaging our services, you agree to the HandyPro Engineering Protocol and the Texas Administrative Code for contracting.
              </p>
              <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-brand-400 hover:text-white transition-colors">
                <Download size={16} /> Download Signed Copy
              </button>
            </div>

            <div className="p-6 border border-secondary-200 dark:border-white/10">
              <h5 className="text-[10px] font-black text-secondary-500 uppercase tracking-widest mb-4">Registry Info</h5>
              <div className="space-y-3">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-secondary-400">Jurisdiction:</span>
                  <span className="text-secondary-900 dark:text-white">Texas, USA</span>
                </div>
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-secondary-400">Arbitration:</span>
                  <span className="text-secondary-900 dark:text-white">Austin, TX</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

      </div>
    </section>
  )
}