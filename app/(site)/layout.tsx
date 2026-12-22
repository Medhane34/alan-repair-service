import FooterOrganism from "@/components/Organism/shared/Footer";
import NavbarOrganism from "@/components/Organism/shared/Navbar";
import ChatSupportWidget from "@/components/Molecules/ChatSupport";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col h-screen">
      <NavbarOrganism />
      <main className="">{children}</main>
      <ChatSupportWidget />
      <FooterOrganism />
    </div>
  );
}
