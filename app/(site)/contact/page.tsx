import EmergencyDispatchOrganism from "@/components/Organism/ContactPage/EmergencyLine";
import ShiftScheduleOrganism from "@/components/Organism/ContactPage/Schedule";
import ServiceAreaMapOrganism from "@/components/Organism/ContactPage/ServiceArea";
import HeroOrganism from "@/components/Organism/HeroSection";
import ContactFormOrganism from "@/components/Organism/shared/ContactForm";
import { title } from "@/components/primitives";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Contact Dispatch | Schedule Alan Repair Service Columbus',
  description: 'Initiate dispatch for critical repairs. 24/7 emergency service available for electrical, plumbing, and thermal system failures.',
  alternates: {
    canonical: 'https://alanrepairservice.com/contact',
  },
};
export default function ContactPage() {
  return (
    <><HeroOrganism
      showBreadcrumbs
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }]}
      title="Initiate Technical"
      highlight="DISPATCH"
      description="The lines are open. Whether you are scheduling a long-term maintenance cycle or require an immediate emergency extraction from a system failure, our dispatchers are standing by to route your request."
      primaryCTA={{ label: "Send Dispatch", href: "#dispatch", variant: "emergency" }}
      secondaryCTA={{ label: "Call Hotline", href: "#hotline", variant: "primary" }}
      imageSrc="/https://images.unsplash.com/photo-1534536281715-e28d76689b4d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29udGFjdCUyMHVzfGVufDB8fDB8fHww"
      imageAlt="Professional dispatcher using a headset in a high-tech control room environment" />
     <div className="div" id="dispatch">
     <ContactFormOrganism />
     </div>
      
       <div className="div" id="hotline">
         <EmergencyDispatchOrganism/>
       </div>
      <ServiceAreaMapOrganism/>
      <ShiftScheduleOrganism/>
      </>
  );
}
