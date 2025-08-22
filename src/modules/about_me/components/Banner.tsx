import React, { useState, useEffect } from "react";
import type { AboutMe } from "../../../types/AboutMe";

interface BannerProps {
  aboutMe: AboutMe;
}

const Banner: React.FC<BannerProps> = ({ aboutMe }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const fadeHeight = window.innerHeight / 2; // fade within half viewport
      let progress = Math.min(scrollTop / fadeHeight, 1);

      // Ease-out smoothing for a natural fade
      progress = Math.pow(progress, 0.7);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const opacity = 1 - scrollProgress;
  const scale = 1 - 0.08 * scrollProgress;
  const blur = 20 * opacity;
  const patternOpacity = 0.5 * opacity;
  const displayStyle = opacity < 0.05 ? "none" : "flex";

  return (
    <div
      className="fixed top-0 left-0 w-full h-screen z-[9999] flex-col justify-center items-center pointer-events-none transition-all duration-300"
      style={{
        display: displayStyle,
        opacity,
        transform: `scale(${scale})`,
        fontFamily: "'Poppins', sans-serif",
        textAlign: "center",
      }}
    >
      {/* Background decorative patterns */}
      <div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)",
          filter: `blur(${blur}px)`,
          opacity: patternOpacity,
        }}
      ></div>

      {/* Main Text with gradient */}
      <h1
        className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-wider bg-clip-text text-transparent pointer-events-auto"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #FF7A18, #AF002D 70%, #319197)",
        }}
      >
        {aboutMe.name}
      </h1>
      <p
        className="mt-4 text-2xl sm:text-3xl italic font-medium pointer-events-auto"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #FF7A18, #AF002D 70%, #319197)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {aboutMe.currentPosition}
      </p>
    </div>
  );
};

export default Banner;
