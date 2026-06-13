import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustSection from "@/components/TrustSection";
import Reviews from "@/components/Reviews";
import BeforeAfter from "@/components/BeforeAfter";
import Services from "@/components/Services";
import WhyChoose from "@/components/WhyChoose";
import Gallery from "@/components/Gallery";
import ReviewsWall from "@/components/ReviewsWall";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ScrollFX from "@/components/ScrollFX";

export default function Home() {
  return (
    <main className="relative">
      <ScrollFX />
      <Navbar />
      <Hero />
      <TrustSection />
      <BeforeAfter />
      <Services />
      <WhyChoose />
      <Gallery />
      <Reviews />
      <ReviewsWall />
      <CTA />
      <Footer />
    </main>
  );
}
