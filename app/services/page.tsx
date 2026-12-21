import HeroOrganism from "@/components/Organism/HeroSection";
import AboutOrganism from "@/components/Organism/HomePage/AboutUs";
import FAQOrganism from "@/components/Organism/ServicePage/FaqSection";
import ServiceProtocolOrganism from "@/components/Organism/ServicePage/HowItWorks";
import ServiceGridOrganism from "@/components/Organism/ServicePage/ServiceGrid";
import EquipmentToolboxOrganism from "@/components/Organism/ServicePage/ToolBox";
import WhyUsOrganism from "@/components/Organism/ServicePage/WhyUs";
import { title } from "@/components/primitives";
import { Zap, Settings, CheckCircle } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Expert Electrical, HVAC & Plumbing Services | Columbus, OH',
  description: 'From grid modernization to thermal system deployment. Explore our OCILB-compliant service arsenal for high-performance properties.',
  alternates: {
    canonical: 'https://alanrepairservice.com/services',
  },
  keywords: ['Electrical panel upgrade', 'HVAC Columbus', 'drain cleaning', 'fridge repair', 'Columbus plumbing'],
};

export default function ServicePage() {
  return (
    <>
    <HeroOrganism
      showBreadcrumbs
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]}
      title="Comprehensive Solution"
      highlight="DEPLOYMENT"
      description="Standard repairs meet advanced technical solutions. We offer a full-spectrum arsenal of services designed to keep your facility, home, or smart-system operating at peak efficiency. No guesswork—just data-driven maintenance."
      primaryCTA={{ label: "Explore Services", href: "#services", variant: "primary" }}
      imageSrc="https://images.unsplash.com/reserve/oIpwxeeSPy1cnwYpqJ1w_Dufer%20Collateral%20test.jpg?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aGFuZHltYW58ZW58MHx8MHx8fDA%3D"
      imageAlt="Smart thermostat installation" 
      trustSignals={[
  { icon: <Zap size={20} />, text: "Industrial Grade" },
  { icon: <Settings size={20} />, text: "Precision Tooling" },
  { icon: <CheckCircle size={20} />, text: "Code Compliant" }
]}/>
      <div id="services" className="scroll-mt-24">
        <ServiceGridOrganism/>
      </div>
     
     <EquipmentToolboxOrganism/>
     <ServiceProtocolOrganism />
     <WhyUsOrganism/>
     <FAQOrganism/>
      </>
  );
}
