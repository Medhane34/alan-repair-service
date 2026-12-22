import type { Metadata } from "next";
import { Lock, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Alan Repair Service | Site Temporarily Unavailable",
  description: "This website is temporarily unavailable. Please check back soon.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SitePausedPage() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6 py-20">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-secondary-100 dark:bg-white/10">
          <Lock className="h-9 w-9 text-brand-500" aria-hidden="true" />
        </div>

        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          This site is temporarily unavailable
        </h1>

        <p className="mt-4 text-base leading-relaxed text-foreground/70 sm:text-lg">
          Our online service is paused for maintenance. Please check back soon.
        </p>

        <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-foreground/60">
          Need help now?
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:gap-6">
          <a
            href="tel:+16143160209"
            className="flex items-center justify-center gap-2 font-semibold hover:underline"
          >
            <Phone className="h-4 w-4 text-brand-500" aria-hidden="true" />
            +1 (614) 316-0209
          </a>
          <a
            href="mailto:alanrepair24@gmail.com"
            className="flex items-center justify-center gap-2 font-semibold hover:underline"
          >
            <Mail className="h-4 w-4 text-brand-500" aria-hidden="true" />
            alanrepair24@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
