import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PainPointsSection from "@/components/PainPointsSection";
import LiveProductSimulator from "@/components/LiveProductSimulator";
import CapabilitiesBento from "@/components/CapabilitiesBento";
import FluidSchedulerDemo from "@/components/FluidSchedulerDemo";
import BenchmarksSection from "@/components/BenchmarksSection";
import DeploymentGuideSection from "@/components/DeploymentGuideSection";
import FaqContactSection from "@/components/FaqContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#14171A]">
      <Navbar />
      <main>
        <HeroSection />
        <PainPointsSection />
        <LiveProductSimulator />
        <CapabilitiesBento />
        <FluidSchedulerDemo />
        <BenchmarksSection />
        <DeploymentGuideSection />
        <FaqContactSection />
      </main>
      <Footer />
    </div>
  );
}
