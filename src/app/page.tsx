import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import CoverageTypes from "@/components/CoverageTypes";
import WhyWire from "@/components/WhyWire";
import Testimonials from "@/components/Testimonials";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <CoverageTypes />
        <WhyWire />
        <Testimonials />
        <QuoteForm />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
