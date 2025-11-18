import StickyHeader from './components/StickyHeader';
import HeroSection from './components/HeroSection';
import ChallengesSolutions from './components/ChallengesSolutions';
import LiveMetrics from './components/LiveMetrics';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import ResourcesRetention from './components/ResourcesRetention';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import ScrollProgress from './components/ScrollProgress';
import ConsultPopup from './components/ConsultPopup';

export default function Home() {
  return (
    <main className="min-h-screen">
      <ScrollProgress />
      <StickyHeader />
      <HeroSection />
      <ChallengesSolutions />
      <LiveMetrics />
      <HowItWorks />
      <Testimonials />
      <ResourcesRetention />
      <Footer />
      <ChatWidget />
      <ConsultPopup />
    </main>
  );
}
