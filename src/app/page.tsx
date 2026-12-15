import Navbar from "@/components/Navbar";
import SectionScroll from "@/components/SectionScroll";
import HeroSection from "@/components/HeroSection";
import FluidSchedulerDemo from "@/components/FluidSchedulerDemo";
import LiveProductSimulator from "@/components/LiveProductSimulator";
import FaqContactSection from "@/components/FaqContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <SectionScroll />
      <main>
        <HeroSection />
        <FluidSchedulerDemo />
        <LiveProductSimulator />
        <FaqContactSection />
      </main>
      <Footer />
    </>
  );
}
