import React from "react";

const HeroSection: React.FC = () => {
  const imageSize =
    "w-[350px] h-[350px] sm:w-[450px] sm:h-[450px] md:w-[550px] md:h-[550px]";

  // Helper to generate random positions and rotations
  const generateRandomStyle = () => {
    const top = Math.floor(Math.random() * 100);
    const left = Math.floor(Math.random() * 100);
    const rotate = Math.floor(Math.random() * 360);
    const scale = 0.8 + Math.random() * 0.6; // scale between 0.8 and 1.4
    return {
      top: `${top}%`,
      left: `${left}%`,
      transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`,
    };
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-16 bg-[var(--color-bg)] overflow-hidden"
    >
      {/* Background Outline Text */}
      <div className="absolute inset-0 select-none pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <span
            key={i}
            style={{
              ...generateRandomStyle(),
              position: "absolute",
              WebkitTextStroke: "1px var(--color-accent-4)",
              color: "transparent",
              fontSize: `${10 + Math.floor(Math.random() * 10)}rem`,
              fontWeight: 800,
              whiteSpace: "nowrap",
              opacity: 0.2, // subtle opacity
              filter: "blur(2px)", // add blur
            }}
          >
            Marcel David
          </span>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center w-full mb-12 relative z-10">
        {/* Left Column */}
        <div className="relative z-10 mb-8 md:mb-0 flex flex-col justify-center max-w-md md:-mr-12 sm:-mr-8 sm:top-2">
          <div
            className="bg-[var(--glass-bg)] backdrop-blur-xl border border-[var(--glass-border)] rounded-2xl px-8 py-10 text-center md:text-left
                       transition-transform duration-300 ease-in-out hover:scale-105 hover:backdrop-blur-2xl hover:shadow-xl"
            style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
          >
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold mb-4
                         bg-gradient-to-r from-[var(--color-accent-1)] via-[var(--color-accent-5)] to-[var(--color-accent-2)]
                         text-transparent bg-clip-text drop-shadow-md"
            >
              Marcel David
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-subtitle font-semibold text-[var(--color-text-dark)] mb-6 border-b border-[var(--color-accent-3)] pb-2 inline-block">
              Jr Software Engineer
            </h2>
            <p className="text-sm sm:text-base font-body text-[var(--color-text-soft)] leading-relaxed">
              Passionate about{" "}
              <span className="text-[var(--color-accent-1)] font-semibold">
                building modern web apps
              </span>{" "}
              and exploring new technologies. Always eager to{" "}
              <span className="text-[var(--color-accent-5)] font-semibold">
                learn
              </span>{" "}
              and improve.
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className={`relative ${imageSize} z-0`}>
          <img
            src="/images/profile-out.png"
            alt="Profile"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
