'use client'

import React from 'react'
import { Accordion, AccordionItem } from "@heroui/accordion"
import { HardHat, HelpCircle, MessageSquare, ShieldCheck, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'
import ButtonAtom from '@/components/Atoms/ButtonAtoms'

const FAQS = [
  {
    title: "What is the 'HandyPro' diagnostic fee?",
    content: "We charge a flat-rate diagnostic fee to cover the deployment of our industrial arsenal to your site. This fee is credited back to your total if you proceed with the repair.",
    icon: Zap
  },
  {
  title: "Do your deployments follow the latest Ohio Building Codes?",
  content: "Absolutely. Every electrical, plumbing, and HVAC installation we perform is engineered to meet or exceed current OCILB standards and local Columbus municipal codes. We prioritize safety and technical integrity in every mission.",
  icon: HardHat // Or keep a similar "Authority" icon like ShieldCheck or Scale
},
  {
    title: "What does the 'Zero-Recall' guarantee cover?",
    content: "It means we do it right the first time. If a repair fails due to our craftsmanship within 12 months, we return and fix it with zero labor costs to you.",
    icon: HelpCircle
  },
  {
    title: "Do you handle emergency dispatch after hours?",
    content: "Our Emergency Line is active 24/7. Deployment times average 60 minutes for electrical and plumbing failures within our primary service zones.",
    icon: MessageSquare
  }
]

export default function FAQOrganism() {
  return (
    <section className="py-24 bg-white dark:bg-secondary-900 transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          
          <div className="mb-16">
            <HeadingAtom 
                variant="section" 
                title="Service Intelligence" 
                highlight="FREQUENTLY ASKED QUESTIONS" 
            />
          </div>

          <Accordion 
            variant="splitted"
            itemClasses={{
              base: "group-[.is-splitted]:bg-secondary-50 dark:group-[.is-splitted]:bg-secondary-800/50 mb-4 border-2 border-transparent hover:border-brand-400/50 transition-all rounded-handy shadow-none",
              title: "text-lg font-black uppercase tracking-tight text-secondary-900 dark:text-white",
              content: "text-secondary-500 dark:text-secondary-400 text-sm leading-relaxed pb-6",
              trigger: "px-6 py-4",
            }}
          >
            {FAQS.map((faq, index) => (
              <AccordionItem
                key={index}
                aria-label={faq.title}
                title={faq.title}
                startContent={<faq.icon className="text-brand-500" size={20} />}
              >
                {faq.content}
              </AccordionItem>
            ))}
          </Accordion>

          {/* SECONDARY CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-16 p-8 bg-brand-400 rounded-handy flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div>
                <h4 className="text-xl font-black text-secondary-900 uppercase">Still have technical questions?</h4>
                <p className="text-secondary-800/80 text-sm font-bold">Speak directly with a Master Technician now.</p>
            </div>
            <ButtonAtom variant="secondary" size="lg">
                Contact Dispatch
            </ButtonAtom>
          </motion.div>

        </div>
      </div>
    </section>
  )
}