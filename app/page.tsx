import type { Metadata } from 'next';
import { GoogleReviews } from "@/components/GoogleReviews";
import { ProjectGallery } from "@/components/ProjectGallery";

import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ProjectGallery />
        <Services />
        <QuoteCalculator />
        <GoogleReviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}