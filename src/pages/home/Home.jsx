import React from 'react';
import HeroSection from './HeroSection';

import CampusLife from './CampusLife';
import Testimonials from './Testimonials';
import AboutMVM from './AboutMVM';
import MVMPartnersSlider from './MVMPartnersSlider';
import StatsBanner from './StatsBanner';
import CurriculumIntro from './CurriculumIntro';
import InfrastructureGrid from './InfrastructureGrid';

const Home = () => {
  return (
    <div>
     
      <HeroSection/>
      <CurriculumIntro/>
      <InfrastructureGrid/>
      <StatsBanner/>
      <MVMPartnersSlider/>
      <AboutMVM/>
      <Testimonials/>
      <CampusLife/>
     
    </div>
  );
}

export default Home;
