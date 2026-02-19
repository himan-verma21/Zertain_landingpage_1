import dynamic from 'next/dynamic';
import Navbar from '@/components/sections/Navbar';
import HeroSection from '@/components/sections/HeroSection';

// Below-fold sections — loaded only when needed, unblocking initial paint
const PartnersSection = dynamic(() => import('@/components/sections/PartnersSection'));
const ProblemSection = dynamic(() => import('@/components/sections/ProblemSection'));
const SolutionSection = dynamic(() => import('@/components/sections/SolutionSection'));
const FeaturesSection = dynamic(() => import('@/components/sections/FeaturesSection'));
const HowItWorksSection = dynamic(() => import('@/components/sections/HowItWorksSection'));
const CaseStudiesSection = dynamic(() => import('@/components/sections/CaseStudiesSection'));
const LeadershipSection = dynamic(() => import('@/components/sections/LeadershipSection'));
const FAQSection = dynamic(() => import('@/components/sections/FAQSection'));
const CTASection = dynamic(() => import('@/components/sections/CTASection'));
const Footer = dynamic(() => import('@/components/sections/Footer'));

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PartnersSection />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <HowItWorksSection />
      <CaseStudiesSection />
      <LeadershipSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
