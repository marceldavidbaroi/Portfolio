import React from "react";
import SidebarNav from "../components/SidebarNav";
import HeroSection from "../components/HeroSection";
import WorkSection from "../components/WorkSection";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";

const HomePage: React.FC = () => {
  return (
    <div className="font-body scroll-smooth">
      <SidebarNav />
      <HeroSection />
      <WorkSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
};

export default HomePage;
