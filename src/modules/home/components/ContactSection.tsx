import React from "react";

const ContactSection: React.FC = () => {
  return (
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
  );
};

export default ContactSection;
