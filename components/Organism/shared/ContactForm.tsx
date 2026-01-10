'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Form } from "@heroui/form"
import { Input, Textarea } from "@heroui/input"
import { Select, SelectItem } from "@heroui/select"
import { Checkbox } from "@heroui/checkbox"
import { addToast } from "@heroui/toast"
import { Send, ShieldCheck, Loader2, CheckCircle2, ArrowRight } from 'lucide-react'

// Atoms & Animation helpers
import HeadingAtom from '@/components/Atoms/HeadingAtom'
import ButtonAtom from '@/components/Atoms/ButtonAtoms'
import { slideUp } from '@/lib/motion'

const SERVICE_OPTIONS = [
  { label: "General Maintenance", value: "general" },
  { label: "Electrical Expert", value: "electrical" },
  { label: "Plumbing", value: "plumbing" },
  { label: "Smart Home & Automation", value: "smart" },
]

export default function ContactFormOrganism() {
  const [isPending, setIsPending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Controlled states for HeroUI components to prevent validation bugs
  const [serviceValue, setServiceValue] = useState(new Set<string>([]));
  const [isPriority, setIsPriority] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Manual validation check for Select state
    if (serviceValue.size === 0) {
      addToast({
        title: "Protocol Error",
        description: "Please select a service type before dispatching.",
        color: "warning",
        variant: "flat"
      });
      return;
    }

    setIsPending(true);
    const formData = new FormData(e.currentTarget);
    const selectedService = Array.from(serviceValue)[0];

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      service: selectedService,
      location: formData.get("location"),
      brief: formData.get("brief"),
      priority: isPriority,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        addToast({
          title: "Dispatch Transmitted",
          description: "Technical lead notified. Stand by for contact.",
          color: "success",
          variant: "flat",
        });
        setIsSubmitted(true);
      } else {
        throw new Error("Dispatch Failed");
      }
    } catch (err) {
      addToast({
        title: "Transmission Error",
        description: "Protocol failed. Please use our emergency phone line.",
        color: "danger",
        variant: "flat",
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section className="py-24 bg-white dark:bg-secondary-900 transition-colors" id="contact">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            variants={slideUp}
            className="text-center mb-12"
          >
            <HeadingAtom 
              variant="section" 
              title="Secure Your Dispatch" 
              highlight="GET A FREE ESTIMATE" 
              align="center"
            />
            <p className="text-secondary-500 dark:text-secondary-400 mt-4 max-w-xl mx-auto">
              Our technical lead will review the specs and contact you to finalize the work order.
            </p>
          </motion.div>

          <div className="relative bg-secondary-50 dark:bg-secondary-800/50 p-8 md:p-12 rounded-handy border-2 border-secondary-100 dark:border-white/5 shadow-industrial min-h-[500px] flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <Form 
                    validationBehavior="native" 
                    onSubmit={onSubmit}
                    className="space-y-8"
                  >
                    {/* 1. CONTACT INFO ROW */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                      <Input
                        isRequired
                        name="name"
                        label="Full Name"
                        labelPlacement="outside"
                        placeholder="John Doe"
                        variant="bordered"
                        classNames={{ label: "font-black uppercase text-[10px] tracking-widest text-secondary-500" }}
                      />
                      <Input
                        isRequired
                        name="email"
                        type="email"
                        label="Email Address"
                        labelPlacement="outside"
                        placeholder="john@example.com"
                        variant="bordered"
                        classNames={{ label: "font-black uppercase text-[10px] tracking-widest text-secondary-500" }}
                      />
                    </div>

                    {/* 2. PROJECT INFO ROW */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                      <Select
                        isRequired
                        name="service"
                        label="Service Required"
                        labelPlacement="outside"
                        placeholder="Select a service"
                        variant="bordered"
                        selectedKeys={serviceValue}
                        onSelectionChange={(keys) => setServiceValue(keys as Set<string>)}
                        classNames={{ label: "font-black uppercase text-[10px] tracking-widest text-secondary-500" }}
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} textValue={opt.label}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </Select>
                      <Input
                        name="location"
                        label="Location"
                        labelPlacement="outside"
                        placeholder="e.g. Austin, TX"
                        variant="bordered"
                        classNames={{ label: "font-black uppercase text-[10px] tracking-widest text-secondary-500" }}
                      />
                    </div>

                    {/* 3. BRIEF AREA */}
                    <Textarea
                      isRequired
                      name="brief"
                      label="Project Brief / Problem Description"
                      labelPlacement="outside"
                      placeholder="Describe the issue or the upgrade you need..."
                      variant="bordered"
                      minRows={4}
                      classNames={{ label: "font-black uppercase text-[10px] tracking-widest text-secondary-500" }}
                    />

                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-4">
                      <Checkbox 
                        isSelected={isPriority} 
                        onValueChange={setIsPriority}
                        color="warning" 
                        size="sm"
                      >
                        <span className="text-xs text-secondary-400 font-bold uppercase tracking-tighter">Request 24-hour priority response</span>
                      </Checkbox>

                      <div className="w-full md:w-auto">
                        <ButtonAtom 
                          type="submit" 
                          variant="primary" 
                          size="lg"
                          disabled={isPending}
                          icon={isPending ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
                          iconPosition="right"
                          className="w-full md:w-64"
                        >
                          {isPending ? "Transmitting..." : "Send Dispatch"}
                        </ButtonAtom>
                      </div>
                    </div>

                    {/* TRUST SIGNAL FOOTER */}
                    <div className="flex items-center justify-center gap-2 pt-8 border-t border-secondary-100 dark:border-white/5">
                      <ShieldCheck size={16} className="text-brand-500" />
                      <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-widest">
                        Secure Industrial Data Transmission Active
                      </span>
                    </div>
                  </Form>
                </motion.div>
              ) : (
                /* SUCCESS STATE */
                <motion.div 
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6 py-12"
                >
                  <div className="inline-flex items-center justify-center p-4 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600 dark:text-green-400 mb-4">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-3xl font-black text-secondary-900 dark:text-white uppercase tracking-tighter">
                    Dispatch Confirmed
                  </h3>
                  <p className="text-secondary-500 max-w-sm mx-auto font-medium">
                    Your technical brief has been encrypted and sent to our lead engineer. Check your email for a copy of the work order request.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="flex items-center gap-2 mx-auto text-xs font-black uppercase tracking-widest text-brand-600 hover:text-brand-500 transition-colors"
                  >
                    Submit another request <ArrowRight size={14} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  )
}