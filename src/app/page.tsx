import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import VideoBand from "@/components/VideoBand";
import Phases from "@/components/Phases";
import CaseStudies from "@/components/CaseStudies";
import Proof from "@/components/Proof";
import CTAFooter from "@/components/CTAFooter";
import MobileStickyCta from "@/components/MobileStickyCta";
import ScrollReveal from "@/components/ScrollReveal";
import BackToTop from "@/components/BackToTop";
import ScrollCue from "@/components/ScrollCue";

export default function Home() {
  return (
    <main>
      <ScrollReveal />
      <Nav />
      <Hero />
      <TrustStrip />
      <VideoBand />
      <Phases />
      <CaseStudies />
      <Proof />
      <CTAFooter />
      <MobileStickyCta />
      <BackToTop />
      <ScrollCue />
    </main>
  );
}
