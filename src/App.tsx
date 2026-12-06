import { Agents } from "@/components/site/agents";
import { Browsing } from "@/components/site/browsing";
import { FinalCta } from "@/components/site/final-cta";
import { Hero } from "@/components/site/hero";
import { HowItWorks } from "@/components/site/how-it-works";
import { Overviews } from "@/components/site/overviews";
import { Problem } from "@/components/site/problem";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { SourceIntelligence } from "@/components/site/source-intelligence";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>

      <SiteNav />

      <main id="main">
        <Hero />
        <Problem />
        <HowItWorks />
        <SourceIntelligence />
        <Overviews />
        <Browsing />
        <Agents />
        <FinalCta />
      </main>

      <SiteFooter />
    </>
  );
}
