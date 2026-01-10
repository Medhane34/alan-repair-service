'use client'

import React, { useRef } from 'react' // 1. Import useRef
import { motion, useScroll, useSpring } from 'framer-motion'
import { Search, Truck, Settings, CheckCircle2 } from 'lucide-react'

// Atoms
import HeadingAtom from '@/components/Atoms/HeadingAtom'

const PROTOCOL_STEPS = [
  {
    id: '01',
    title: "System Analysis",
    subtitle: "The Diagnostic Phase",
    desc: "We perform a 360° diagnostic scan of your system failure or project requirements to ensure a zero-error estimate.",
    icon: Search,
    specs: ["Thermal Mapping", "Code Audit", "Digital Quote"]
  },
  {
    id: '02',
    title: "Unit Deployment",
    subtitle: "The Arrival Phase",
    desc: "Our technicians arrive in specialized mobile workshops, fully equipped with industrial-grade tools for immediate action.",
    icon: Truck,
    specs: ["GPS Tracking", "On-Time Guarantee", "Full Tool-Kit"]
  },
  {
    id: '03',
    title: "Precision Execution",
    subtitle: "The Technical Phase",
    desc: "Work is performed following strict engineering standards. No shortcuts, only code-compliant, durable solutions.",
    icon: Settings,
    specs: ["Industrial Materials", "Safety Protocol", "Live Monitoring"]
  },
  {
    id: '04',
    title: "Final Certification",
    subtitle: "The Sign-Off Phase",
    desc: "A final multi-point inspection is conducted. We don't leave until the system is certified and the workspace is spotless.",
    icon: CheckCircle2,
    specs: ["100% Test Run", "Clean-Up Guard", "Warranty Issued"]
  }
]

export default function ServiceProtocolOrganism() {
  // 2. Create a ref for the container
  const containerRef = useRef<HTMLDivElement>(null);

  // 3. Target the scroll progress to this specific container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // "start end" = starts when top of container hits bottom of viewport
    // "end end" = ends when bottom of container hits bottom of viewport
    offset: ["start center", "end center"] 
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} className="py-24 bg-white dark:bg-secondary-900 transition-colors relative">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-24">
            <HeadingAtom 
                variant="section" 
                title="Mission Protocol" 
                highlight="HOW WE OPERATE" 
                align="center"
            />
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* THE CENTRAL CONDUIT (Background Line - Always there) */}
          <div className="absolute left-[22px] md:left-1/2 top-0 bottom-0 w-1 bg-secondary-100 dark:bg-secondary-800 -translate-x-1/2 rounded-full" />
          
          {/* THE ENERGIZED LINE (Targeted Scroll Progress) */}
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className="absolute left-[22px] md:left-1/2 top-0 bottom-0 w-1 bg-brand-400 -translate-x-1/2 rounded-full z-10 shadow-[0_0_15px_rgba(251,191,36,0.5)]"
          />

          <div className="space-y-32">
            {PROTOCOL_STEPS.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-0 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* CONTENT SIDE */}
                <div className="w-full md:w-5/12">
                  <div className={`p-8 bg-secondary-50 dark:bg-secondary-800/50 rounded-handy border-2 border-transparent hover:border-brand-400 transition-all duration-500 group ${
                    index % 2 === 0 ? 'text-left' : 'md:text-right'
                  }`}>
                    <span className="text-brand-500 font-mono text-xs font-black tracking-widest mb-2 block uppercase">
                        Phase {step.id} — {step.subtitle}
                    </span>
                    <h3 className="text-2xl font-black text-secondary-900 dark:text-white mb-4 uppercase">{step.title}</h3>
                    <p className="text-secondary-500 dark:text-secondary-400 text-sm leading-relaxed mb-6">
                        {step.desc}
                    </p>
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'justify-start' : 'md:justify-end'}`}>
                        {step.specs.map(spec => (
                            <span key={spec} className="text-[9px] font-bold px-2 py-1 bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-white/10 rounded uppercase">
                                {spec}
                            </span>
                        ))}
                    </div>
                  </div>
                </div>

                {/* THE HUB (Circle on the line) */}
                <div className="absolute left-[22px] md:left-1/2 -translate-x-1/2 z-20">
                  <div className="w-12 h-12 bg-secondary-900 border-4 border-brand-400 rounded-full flex items-center justify-center shadow-industrial group-hover:scale-110 transition-transform">
                    <step.icon size={20} className="text-brand-400" />
                  </div>
                </div>

                {/* PLACEHOLDER SIDE */}
                <div className="hidden md:block md:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}