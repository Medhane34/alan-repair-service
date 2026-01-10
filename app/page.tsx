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
        title="Your Neighborhood Pros for Reliable"
        highlight="Home Repairs"
        description="Licensed, insured, and ready to fix anything from leaky pipes to smart home installs. Get a transparent quote in minutes."
        primaryCTA={{ label: "Book a Repair", href: "/booking", variant: "primary", icon: <Wrench size={20} /> }}
        secondaryCTA={{ label: "Emergency Service", href: "/contact", variant: "emergency", icon: <Phone size={20} /> }}
        imageSrc="/hero-handyman.jpg"
        imageAlt="Handyman working on electrical panel"
        trustSignals={[
          { icon: <ShieldCheck size={20} />, text: "Licensed & Insured" },
          { icon: <Star size={20} />, text: "4.9/5 Rating" }
        ]} />
        <AboutOrganism title={"Infrastructure-Grade Care for"} highlight={"EVERY PROPERTY"} content={"We don't just fix problems; we engineer solutions. Founded on the principles of industrial discipline, HandyPro brings a master-level approach to residential and commercial maintenance. Whether it's a critical electrical repair or a complex smart-home integration, our mission is to ensure your property operates with the precision of a high-performance facility."} imageSrc={"/gallery/kitchen-before.jpg"} experienceYears={15} />
        
     <ServiceMosaicOrganism />
     <TestimonialMarqueeOrganism />
     <ProjectGalleryOrganism/>
     <EmergencyBannerOrganism/>
     <ContactFormOrganism />
</>
  );
}
