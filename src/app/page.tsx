import Navbar from "@/components/Navbar";
import HanokStory from "@/components/HanokStory";
import { SpecsSection, ValueGrid } from "@/components/ProductSections";
import FluidSchedulerDemo from "@/components/FluidSchedulerDemo";
import LiveProductSimulator from "@/components/LiveProductSimulator";
import FaqContactSection from "@/components/FaqContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HanokStory />
        <ValueGrid />
        <FluidSchedulerDemo />
        <LiveProductSimulator />
        <SpecsSection />
        <FaqContactSection />
      </main>
      <Footer />
    </>
  );
}
