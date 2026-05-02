import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SocialProof from "./components/SocialProof";
import HowItWorks from "./components/HowItWorks";
import AIItinerary from "./components/AIItinerary";
import TravelBuddy from "./components/TravelBuddy";
import ChatSocial from "./components/ChatSocial";
import Booking from "./components/Booking";
import Premium from "./components/Premium";
import FeatureGrid from "./components/FeatureGrid";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative bg-[#0B0F1A] text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <SocialProof />
      <HowItWorks />
      <AIItinerary />
      <TravelBuddy />
      <ChatSocial />
      <Booking />
      <Premium />
      <FeatureGrid />
      <CTASection />
      <Footer />
    </main>
  );
}
