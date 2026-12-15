import React from 'react';
import CountdownTimer from '../components/CountdownTimer';
import HeroStoryStage from '../components/HeroStoryStage';
import AboutSymposiumSection from '../components/AboutSymposiumSection';
import AboutSathyabamaSection from '../components/AboutSathyabamaSection';
import DimensionsExplorer from '../components/DimensionsExplorer';
import EventsCatalogueSection from '../components/EventsCatalogueSection';
import RegistrationSection from '../components/RegistrationSection';
import ScheduleSection from '../components/ScheduleSection';
import PrizesSection from '../components/PrizesSection';
import RulesSection from '../components/RulesSection';
import ContactSection from '../components/ContactSection';
import { assetsConfig } from '../config/assetsConfig';

export default function HomePage() {
  return (
    <main>
      {/* Continuous college photo background spanning Countdown + Hero immediately below ticker */}
      <div className="hero-bg-stage">
        <div className="hero-bg-wrap" aria-hidden="true">
          <div
            className="hero-bg-photo"
            style={{
              '--hero-bg-desktop': `url("${assetsConfig.heroCollegeBg.src}")`,
              '--hero-bg-mobile': `url("${assetsConfig.heroCollegeBg.mobileSrc}")`,
            }}
          />
          <div className="hero-bg-overlay" />
        </div>

        {/* 3. Countdown section */}
        <CountdownTimer />

        {/* 4. V-formation guardian character showcase */}
        <HeroStoryStage />
      </div>

      {/* 5. About the Symposium */}
      <AboutSymposiumSection />

      {/* 6. About Sathyabama (placed BEFORE Interactive Seven Dimensions Explorer) */}
      <AboutSathyabamaSection />

      {/* 7. Interactive Seven Dimensions Explorer */}
      <DimensionsExplorer />

      {/* 8. Events catalogue with multi-category filters */}
      <EventsCatalogueSection />

      {/* Holographic Access Pass Dedicated Registration Section */}
      <RegistrationSection />

      {/* 9. Symposium Schedule */}
      <ScheduleSection />

      {/* 10. Prizes */}
      <PrizesSection />

      {/* 11. Rules and Regulations */}
      <RulesSection />

      {/* 12. Contact Section */}
      <ContactSection />
    </main>
  );
}
