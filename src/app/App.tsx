import { Navigation } from './components/navigation';
import { HeroSection } from './components/hero-section';
import { PropertySearch } from './components/property-search';
import { FeaturedProperties } from './components/featured-properties';
import { WhyChoose } from './components/why-choose';
import { AboutSection } from './components/about-section';
import { ServicesSection } from './components/services-section';
import { TeamsSection } from './components/teams-section';
import { TestimonialsSection } from './components/testimonials-section';
import { MarketInsights } from './components/market-insights';
import { ContactSection } from './components/contact-section';
import { SocialMediaSection } from './components/social-media-section';
import { Footer } from './components/footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] font-['Inter']">
      <Navigation />
      <HeroSection />
      <PropertySearch />
      <FeaturedProperties />
      <WhyChoose />
      <AboutSection />
      <ServicesSection />
      <TeamsSection />
      <TestimonialsSection />
      <MarketInsights />
      <ContactSection />
      <SocialMediaSection />
      <Footer />
    </div>
  );
}
