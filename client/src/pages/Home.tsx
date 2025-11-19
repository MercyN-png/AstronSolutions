import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import HardwareSolutions from "@/components/HardwareSolutions";
import SoftwareSolutions from "@/components/SoftwareSolutions";
import ERPSystems from "@/components/ERPSystems";
import KeyDifferentiators from "@/components/KeyDifferentiators";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <HardwareSolutions />
        <SoftwareSolutions />
        <ERPSystems />
        <KeyDifferentiators />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
