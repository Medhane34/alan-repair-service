import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import { Link } from "@heroui/link";
import clsx from "clsx";

import { Providers } from "./providers";

import { siteConfig } from "@/config/site";
import { fontSans } from "@/config/fonts";
import { Navbar } from "@/components/navbar";
import FooterOrganism from "@/components/Organism/shared/Footer";
import NavbarOrganism from "@/components/Organism/shared/Navbar";
import ChatSupportWidget from "@/components/Molecules/ChatSupport";



export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export const metadata: Metadata = { // This line is causing the redeclaration error
  metadataBase: new URL('https://alanrepairservice.com'),
  openGraph: {
    siteName: 'Alan Repair Service',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head />
      <body
        className={clsx(
          "min-h-screen text-foreground bg-background font-sans antialiased",
          fontSans.variable,
        )}
      >
        <Providers themeProps={{ attribute: "class", defaultTheme: "dark" }}>
          <div className="relative flex flex-col h-screen">
            <NavbarOrganism/>
            <main className="">
              {children}
            </main>
            <ChatSupportWidget/>
            <FooterOrganism/>
          </div>
        </Providers>
      </body>
    </html>
  );
}
