import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyLounge from "@/components/WhyLounge";
import MachinesTech from "@/components/MachinesTech";
import ServicesMenu from "@/components/ServicesMenu";
import LoungeExperience from "@/components/LoungeExperience";
import EcoCommitment from "@/components/EcoCommitment";
import LoungeRewards from "@/components/LoungeRewards";
import HowItWorks from "@/components/HowItWorks";
import FollowTheBuildSection from "@/components/FollowTheBuildSection";
import AboutSection from "@/components/AboutSection";
import LocationSection from "@/components/LocationSection";
import FAQSection from "@/components/FAQSection";
import EmailCapture from "@/components/EmailCapture";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";

const Index = () => (
  <div className="min-h-screen overflow-x-hidden">
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
    <Navbar />
    <main id="main-content" tabIndex={-1} className="outline-none">
      <HeroSection />
      <WhyLounge />
      <MachinesTech />
      <ServicesMenu />
      <LoungeExperience />
      <EcoCommitment />
      <LoungeRewards />
      <FAQSection />
      <HowItWorks />
      <FollowTheBuildSection />
      <AboutSection />
      <LocationSection />
      <EmailCapture />
    </main>
    <Footer />
    <MobileBottomBar />
  </div>
);

export default Index;
