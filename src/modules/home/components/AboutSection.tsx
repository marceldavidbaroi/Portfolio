import React from "react";

const AboutSection: React.FC = () => {
  return (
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
  );
};

export default AboutSection;
