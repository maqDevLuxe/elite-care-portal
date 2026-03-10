/**
 * VIP Concierge Medicine — Landing Page
 * 14 modular sections assembled into a long-form elite experience.
 */
import { useScrollReveal } from "@/hooks/useScrollReveal";
import EliteNavbar from "@/components/landing/EliteNavbar";
import HeroSection from "@/components/landing/HeroSection";
import AffiliationsSection from "@/components/landing/AffiliationsSection";
import ServicesSection from "@/components/landing/ServicesSection";
import DirectAccessSection from "@/components/landing/DirectAccessSection";
import MetricsSection from "@/components/landing/MetricsSection";
import FacilitiesSection from "@/components/landing/FacilitiesSection";
import CarePlansSection from "@/components/landing/CarePlansSection";
import LifestyleImageSection from "@/components/landing/LifestyleImageSection";
import CountersSection from "@/components/landing/CountersSection";
import LongevitySection from "@/components/landing/LongevitySection";
import PrivacySection from "@/components/landing/PrivacySection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import MembershipCTA from "@/components/landing/MembershipCTA";

const Index = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      {/* Section 1 */}
      <EliteNavbar />
      {/* Section 2 */}
      <HeroSection />
      {/* Section 3 */}
      <AffiliationsSection />
      {/* Section 4 */}
      <ServicesSection />
      {/* Section 5 */}
      <DirectAccessSection />
      {/* Section 6 */}
      <MetricsSection />
      {/* Section 7 */}
      <FacilitiesSection />
      {/* Section 8 */}
      <CarePlansSection />
      {/* Section 9 */}
      <LifestyleImageSection />
      {/* Section 10 */}
      <CountersSection />
      {/* Section 11 */}
      <LongevitySection />
      {/* Section 12 */}
      <PrivacySection />
      {/* Section 13 */}
      <TestimonialsSection />
      {/* Section 14 */}
      <MembershipCTA />
    </div>
  );
};

export default Index;
