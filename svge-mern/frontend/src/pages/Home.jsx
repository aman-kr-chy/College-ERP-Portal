import React from 'react';
import TopBar from '../components/TopBar';
import LogoHeader from '../components/LogoHeader';
import Navbar from '../components/Navbar';
import HeroSlider from '../components/HeroSlider';
import Categories from '../components/Categories';
import About from '../components/About';
import HeroBanner from '../components/HeroBanner';

import Steps from '../components/Steps';
import Courses from '../components/Courses';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import MapSection from '../components/MapSection';

const Home = () => {
  return (
    <>
      <TopBar />
      <LogoHeader />
      <Navbar />
      <HeroSlider />
      <Categories />
      <About />
      <HeroBanner />

      <Steps />
      <Courses />
      <Testimonials />
      <MapSection />
      <Footer />
    </>
  );
};

export default Home;
