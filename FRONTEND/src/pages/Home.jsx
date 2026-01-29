import React from "react";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";
import PatientStories from "../components/PatientStories";
import FeatureSection from "../components/FeatureSection";
import Pricing from "../components/Pricing";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <FeatureSection />
      <Pricing />
      <PatientStories />
      <Footer />
    </div>
  );
};

export default Home;
