import { MotionConfig } from 'framer-motion';
import { Footer } from './components/layout/Footer';
import { MobileActionBar } from './components/layout/MobileActionBar';
import { Navbar } from './components/layout/Navbar';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { TopBar } from './components/layout/TopBar';
import { About } from './components/sections/About';
import { CTABanner } from './components/sections/CTABanner';
import { HealthTipsAndFAQ } from './components/sections/HealthTipsAndFAQ';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { StatsBanner } from './components/sections/StatsBanner';
import { Testimonials } from './components/sections/Testimonials';
import { WhyChooseUs } from './components/sections/WhyChooseUs';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface-light text-ink overflow-x-clip">
        <TopBar />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <Hero />
          <About />
          <StatsBanner />
          <Services />
          <WhyChooseUs />
          <Testimonials />
          <HealthTipsAndFAQ />
          <CTABanner />
        </main>
        <Footer />
        <MobileActionBar />
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
