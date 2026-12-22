import { Link } from "@heroui/link";
import { Snippet } from "@heroui/snippet";
import { Code } from "@heroui/code";
import { button as buttonStyles } from "@heroui/theme";

import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import { GithubIcon } from "@/components/icons";
import HeroOrganism from "@/components/Organism/HeroSection";
import { Wrench, Phone, ShieldCheck, Star } from "lucide-react";
import AboutOrganism from "@/components/Organism/HomePage/AboutUs";
import ServiceMosaicOrganism from "@/components/Organism/HomePage/ServiceOverview";
import TestimonialMarqueeOrganism from "@/components/Organism/HomePage/Testimonial";
import ProjectGalleryOrganism from "@/components/Molecules/BeforeAfterMolecule";
import EmergencyBannerOrganism from "@/components/Organism/HomePage/EmergencyBanner";
import ContactFormOrganism from "@/components/Organism/shared/ContactForm";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: 'Alan Repair Service | Industrial-Grade Home Repair Columbus',
  description: 'Precision HVAC, electrical, and plumbing solutions in Columbus, Ohio. OCILB compliant repairs for homeowners who demand durability.',
  alternates: {
    canonical: 'https://alanrepairservice.com',
  },
  keywords: ['Columbus repair', 'home maintenance', 'HVAC Columbus', 'Alan Repair', '614 corridor', 'OCILB compliant'],
};


export default function Home() {
  return (
   /*  <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <div className="inline-block max-w-xl text-center justify-center">
        <span className={title()}>Make&nbsp;</span>
        <span className={title({ color: "violet" })}>beautiful&nbsp;</span>
        <br />
        <span className={title()}>
          websites regardless of your design experience.
        </span>
        <div className={subtitle({ class: "mt-4" })}>
          Beautiful, fast and modern React UI library.
        </div>
      </div>

    </section> */
    <>
      <HeroOrganism
       title="Infrastructure-Grade"
  highlight="REPAIR SERVICE"
  description="Industrial discipline for the Columbus corridor. From critical electrical deployments to advanced HVAC maintenance, Alan Repair Service delivers precision-engineered solutions for high-performance properties."
   primaryCTA={{ label: "Book a Repair", href: "/booking", variant: "primary", icon: <Wrench size={20} /> }}
        secondaryCTA={{ label: "Emergency Service", href: "/contact", variant: "emergency", icon: <Phone size={20} /> }}
        imageSrc="/hero-handyman.jpg"
        imageAlt="Handyman working on electrical panel"
        trustSignals={[
  { icon: <ShieldCheck size={20} />, text: "TX Regulatory Compliant" }, // Replaces Licensed & Insured
  { icon: <Star size={20} />, text: "4.9/5 Rating" }
]} />
     <AboutOrganism 
  title="Infrastructure-Grade Care for" 
  highlight="OHIO PROPERTIES" 
  content="We don't just fix problems; we engineer solutions. Founded on the principles of industrial discipline, Alan Repair Service brings a master-level approach to residential and commercial maintenance across Columbus. Whether it's a critical electrical deployment or complex system optimization, our mission is to ensure your property operates with the precision of a high-performance facility." 
  imageSrc="/gallery/kitchen-before.jpg" 
  experienceYears={15} 
/>   
     <ServiceMosaicOrganism />
     <TestimonialMarqueeOrganism />
     <ProjectGalleryOrganism/>
     <EmergencyBannerOrganism/>
     <ContactFormOrganism />
</>
  );
}
