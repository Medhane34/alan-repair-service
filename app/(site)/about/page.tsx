import CertificationsOrganism from "@/components/Organism/AboutPage/Certification";
import OurStoryOrganism from "@/components/Organism/AboutPage/OurStory";
import TeamBioOrganism from "@/components/Organism/AboutPage/Team";
import ValuesPhilosophyOrganism from "@/components/Organism/AboutPage/Values";
import HeroOrganism from "@/components/Organism/HeroSection";
import { Award, ShieldCheck, UserCheck, Wrench } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'About Alan Repair Service | Infrastructure Mastery in Ohio',
  description: 'Founded on industrial discipline, Alan Repair Service brings master-level engineering to residential maintenance in the 614 corridor.',
  alternates: {
    canonical: 'https://alanrepairservice.com/about',
  },
};

export default function AboutPage() {
  return (
       <><HeroOrganism
      showBreadcrumbs
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us", href: "/about" }]}
      title="Precision Engineered"
      highlight="CRAFTSMANSHIP"
      description="From industrial electrical grids to custom residential automation, we bridge the gap between heavy-duty engineering and everyday reliability. Our mission is to provide ohio with infrastructure-grade maintenance that stands the test of time"
      primaryCTA={{ label: "Read Our Story", href: "#story", variant: "primary" }}
      secondaryCTA={{ label: "View Credentials", href: "#certifications", variant: "secondary", icon: <Wrench size={20} /> }}
      imageSrc="https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFuZHltYW58ZW58MHx8MHx8fDA%3D"
      imageAlt="Smart thermostat installation" 
      trustSignals={[
  { icon: <ShieldCheck size={20} />, text: "Ohio Master Licensed" },
  { icon: <Award size={20} />, text: "15+ Years Mastery" },
  { icon: <UserCheck size={20} />, text: "Vetted Technicians" }
]}
      />
      <div className="scroll-mt-24" id="story">
       <OurStoryOrganism />
      </div>
      
      <ValuesPhilosophyOrganism />
      <TeamBioOrganism/>
      <div id="certifications">
      <CertificationsOrganism/>
      </div>
      
      </>
  );
}
