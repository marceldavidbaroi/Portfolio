import React from "react";

const HomePage: React.FC = () => {
  const imageSize =
    "w-[350px] h-[350px] sm:w-[450px] sm:h-[450px] md:w-[550px] md:h-[550px]";

  return (
    <div className="font-body scroll-smooth">
      {/* Floating Sidebar for Navigation */}
      <nav className="fixed top-1/2 left-4 transform -translate-y-1/2 z-50 flex flex-col space-y-4">
        {["hero", "work", "about", "contact"].map((section) => (
          <a
            key={section}
            href={`#${section}`}
            className="w-4 h-4 rounded-full bg-[var(--color-accent-1)] hover:bg-[var(--color-accent-2)] transition-colors"
          />
        ))}
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-16 bg-[var(--color-bg)]"
      >
        <div className="flex flex-col md:flex-row items-center justify-center w-full mb-12">
          {/* Left Column: Details */}
          <div className="relative z-10 mb-8 md:mb-0 flex flex-col justify-center max-w-md md:-mr-12 sm:-mr-8 sm:top-2">
            <div
              className="bg-[var(--glass-bg)] backdrop-blur-xl border border-[var(--glass-border)] rounded-2xl px-8 py-10 text-center md:text-left"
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

          {/* Right Column: Image */}
          <div className={`relative ${imageSize} z-0`}>
            <img
              src="/images/profile-out.png"
              alt="Profile"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section
        id="work"
        className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-bg-light)] shadow-xl rounded-3xl px-4 md:px-16"
      >
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-accent-2)] mb-8">
          Work
        </h2>
        <p className="text-base md:text-lg font-body text-[var(--color-text-dark)] max-w-3xl text-center">
          Showcase of my projects and contributions. I specialize in React,
          TailwindCSS, and modern web technologies to build responsive and
          dynamic web applications.
        </p>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-bg)] px-4 md:px-16 text-[var(--color-text-dark)]"
      >
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">
          About
        </h2>
        <p className="text-base md:text-lg font-body max-w-3xl text-center">
          I am a Jr Software Engineer passionate about creating modern,
          user-friendly web applications. I enjoy learning new technologies and
          continuously improving my skills.
        </p>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-bg-light)] shadow-xl z-10 rounded-3xl px-4 md:px-16 text-[var(--color-text-dark)]"
      >
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">
          Contact
        </h2>
        <p className="text-base md:text-lg font-body max-w-3xl text-center mb-4">
          Let's connect! You can reach me via email or through my social media
          profiles.
        </p>
        <div className="flex space-x-4">
          <a
            href="mailto:marcel@example.com"
            className="px-6 py-2 rounded bg-[var(--color-accent-1)] text-white font-semibold hover:bg-[var(--color-accent-5)] transition-colors"
          >
            Email Me
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 rounded bg-[var(--color-accent-2)] text-white font-semibold hover:bg-[var(--color-accent-5)] transition-colors"
          >
            GitHub
          </a>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
