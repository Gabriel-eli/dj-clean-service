import SiteHeader from "@/components/site/SiteHeader";
import ScrollProgress from "@/components/site/ScrollProgress";
import Hero from "@/components/site/Hero";
import BeforeAfter from "@/components/site/BeforeAfter";
import VideoShowcase from "@/components/site/VideoShowcase";
import Marquee from "@/components/site/Marquee";
import Services from "@/components/site/Services";
import About from "@/components/site/About";
import Testimonials from "@/components/site/Testimonials";
import Payment from "@/components/site/Payment";
import ContactSection from "@/components/site/ContactSection";
import SiteFooter from "@/components/site/SiteFooter";
import WhatsAppFab from "@/components/site/WhatsAppFab";

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <ScrollProgress />
      <SiteHeader />
      <main>
        <Hero />
        <BeforeAfter />
        <VideoShowcase />
        <Marquee />
        <Services />
        <About />
        <Testimonials />
        <Payment />
        <ContactSection />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
