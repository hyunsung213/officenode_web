import Navbar from "@/components/Navbar";
import HanokStory from "@/components/HanokStory";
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
        <FluidSchedulerDemo />
        <LiveProductSimulator />
        <FaqContactSection />
      </main>
      <Footer />
    </>
  );
}
