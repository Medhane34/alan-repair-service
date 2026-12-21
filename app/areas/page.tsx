import CityGridOrganism from "@/components/Organism/AreasPage/CityGrid";
import LiveDispatchTickerOrganism from "@/components/Organism/AreasPage/LiveDispatch";
import LocalStandardsOrganism from "@/components/Organism/AreasPage/LocalStandard";
import RadarMapOrganism from "@/components/Organism/AreasPage/RadarMap";
import HeroOrganism from "@/components/Organism/HeroSection";
import { title } from "@/components/primitives";
import { Truck, MapPin, Clock } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Service Areas | Rapid Response Corridor Columbus & 614',
  description: 'Strategically headquartered to serve Columbus, Dublin, Westerville, and New Albany. Fast dispatch across the I-270 outerbelt.',
  alternates: {
    canonical: 'https://alanrepairservice.com/areas',
  },
};


export default function AreasPage() {
  return (

        <>
        <HeroOrganism
      showBreadcrumbs
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Areas We Serve", href: "/areas" }]}
      title="Rapid Response"
      highlight="CORRIDOR"
      description="Strategically headquartered to serve the Greater Ohio area and the surrounding industrial parks. We maintain a fleet of service vehicles ready for immediate dispatch across ohio state."
      primaryCTA={{ label: "Check Your Zip", href: "#areas", variant: "primary" }}
      secondaryCTA={{ label: "View Local Standard", href: "#standard", variant: "secondary" }}
      imageSrc="https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bG9jYXRpb258ZW58MHx8MHx8fDA%3D"
      imageAlt="location map image" 
      trustSignals={[
  { icon: <Truck size={20} />, text: "Fleet GPS Tracked" },
  { icon: <MapPin size={20} />, text: "Ohio Regional HQ" },
  { icon: <Clock size={20} />, text: "Local Dispatch" }
]}
      />
      <div id="areas" className="scroll-mt-24">
     <RadarMapOrganism />
      </div>
      
      <CityGridOrganism/>
      <div className="scroll-mt-24" id="standard">
    <LocalStandardsOrganism/>
      </div>
      
      <LiveDispatchTickerOrganism/>
      </>
  );
}
