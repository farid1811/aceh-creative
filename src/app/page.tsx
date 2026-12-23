import { AcehPattern } from "@/components/AcehPattern";
import { BrandLogo } from "@/components/BrandLogo";
import { Faq } from "@/components/Faq";
import { FinalCta, Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { OrderProvider } from "@/components/OrderProvider";
import { Pricelist } from "@/components/Pricelist";
import { ScrollMotion } from "@/components/ScrollMotion";
import { Services } from "@/components/Services";
import { Workflow } from "@/components/Workflow";

export default function Home() {
  return (
    <OrderProvider>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-4 focus:py-3"
      >
        Langsung ke konten
      </a>
      <Navbar logo={<BrandLogo />} />
      <ScrollMotion />
      <main id="konten" tabIndex={-1} className="outline-none">
        <Hero />
        <AcehPattern variant="divider" />
        <Services />
        <AcehPattern variant="divider" />
        <Pricelist />
        <AcehPattern variant="divider" />
        <Workflow />
        <AcehPattern variant="divider" />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </OrderProvider>
  );
}
