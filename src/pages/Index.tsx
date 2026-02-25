import HeroSection from "@/components/home/HeroSection";
import TrustBanner from "@/components/home/TrustBanner";
import BestsellerSection from "@/components/home/BestsellerSection";
import StorySection from "@/components/home/StorySection";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import { WineSpiritsTeaser, RecipeTeaser, NewsletterSection } from "@/components/home/BottomSections";

const Index = () => {
  return (
    <>
      <HeroSection />
      <TrustBanner />
      <BestsellerSection />
      <StorySection />
      <ProcessSection />
      <TestimonialsSection />
      <WineSpiritsTeaser />
      <RecipeTeaser />
      <NewsletterSection />
    </>
  );
};

export default Index;
