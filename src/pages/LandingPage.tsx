import FeatureSection from '@/components/landing/FeatureSection';
import FinalCtaSection from '@/components/landing/FinalCtaSection';
import HeroSection from '@/components/landing/HeroSection';
import MetricsSection from '@/components/landing/MetricsSection';
import PricingSection from '@/components/landing/PricingSection';
import ShowcaseSection from '@/components/landing/ShowcaseSection';
import WorkflowSection from '@/components/landing/WorkflowSection';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';

export default function LandingPage() {
  return (
    <div className='min-h-screen overflow-hidden bg-slate-950 text-white'>
      <Header />
      <main>
        <HeroSection />
        <FeatureSection />
        <MetricsSection />
        <ShowcaseSection />
        <WorkflowSection />
        <PricingSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
