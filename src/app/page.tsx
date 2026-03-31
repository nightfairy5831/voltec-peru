import HeroSlider from "@/components/sections/HeroSlider";
import ServicesGrid from "@/components/sections/ServicesGrid";
import StatsCounter from "@/components/sections/StatsCounter";
import Gallery from "@/components/sections/Gallery";
import ClientMarquee from "@/components/sections/ClientMarquee";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <ServicesGrid />
      <StatsCounter />
      <Gallery />
      <ClientMarquee />
      <CTASection />
    </>
  );
}
