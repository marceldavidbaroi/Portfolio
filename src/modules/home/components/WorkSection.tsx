import React from "react";

const WorkSection: React.FC = () => {
  return (
    <section
      id="work"
      className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-bg-light)] shadow-xl rounded-3xl px-4 md:px-16"
    >
      <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-accent-2)] mb-8">
        Work
      </h2>
      <p className="text-base md:text-lg font-body text-[var(--color-text-dark)] max-w-3xl text-center">
        Showcase of my projects and contributions. I specialize in React,
        TailwindCSS, and modern web technologies to build responsive and dynamic
        web applications.
      </p>
    </section>
  );
};

export default WorkSection;
