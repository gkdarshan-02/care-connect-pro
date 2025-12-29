import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import NursesSection from "@/components/sections/NursesSection";
import AppointmentsSection from "@/components/sections/AppointmentsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import FooterSection from "@/components/sections/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <NursesSection />
        <ServicesSection />
        <AppointmentsSection />
        <HowItWorksSection />
      </main>
      <FooterSection />
    </div>
  );
};

export default Index;
