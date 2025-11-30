import { Hero } from '../components/Hero';
import { FeatureCardSection } from '../components/FeatureCardSection';
import { GameDemosSection } from '../components/GameDemosSection';
import { GrowingCommunity } from '../components/GrowingCommunity';
import { PricingSection } from '../components/PricingSection';
import { CTASection } from '../components/CTASection';
import { Footer } from '../components/Footer';

export function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      
      <FeatureCardSection />

      <GameDemosSection />

      <GrowingCommunity />

      <PricingSection />

      <CTASection />

      <Footer />
    </div>
  );
}
