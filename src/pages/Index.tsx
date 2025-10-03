import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StatsAndCertifications from "@/components/StatsAndCertifications";
import WhoWeAre from "@/components/WhoWeAre";
import ServicesWeProvide from "@/components/ServicesWeProvide";
import InsightCards from "@/components/InsightCards";
import WhyChooseUs from "@/components/WhyChooseUs";
import TransformBusinessCTA from "@/components/TransformBusinessCTA";
import ClientTestimonials from "@/components/ClientTestimonials";
import LatestInsights from "@/components/LatestInsights";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <StatsAndCertifications />
      <WhoWeAre />
      <ServicesWeProvide />
      <InsightCards />
      <WhyChooseUs />
      <TransformBusinessCTA />
      <ClientTestimonials />
      <LatestInsights />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
