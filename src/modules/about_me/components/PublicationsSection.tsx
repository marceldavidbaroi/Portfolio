import React from "react";
import type { AboutMe } from "../../../types/AboutMe";

interface PublicationsSectionProps {
  aboutMe: AboutMe;
}

const PublicationsSection: React.FC<PublicationsSectionProps> = ({
  aboutMe,
}) => {
  return (
    <section className="space-y-6 mt-8">
      <h2 className="text-3xl font-bold flex items-center gap-3 text-[var(--color-accent-2)] border-b-2 border-[var(--color-accent-2)] pb-2">
        Publications
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {aboutMe.publications.map(
          ({ title, publisher, date, link, summary }, idx) => (
            <a
              key={idx}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className={`block p-6 rounded-xl shadow-md transform transition duration-300 hover:scale-[1.02] hover:shadow-lg
              ${
                idx % 2 === 0
                  ? "bg-[var(--color-bg-light)] dark:bg-[var(--color-bg-light)]"
                  : "bg-[var(--color-bg)] dark:bg-[var(--color-bg)]"
              }`}
              style={{ willChange: "transform, box-shadow" }}
            >
              <h3 className="text-xl font-semibold mb-2 text-[var(--color-accent-1)]">
                {title}
              </h3>
              <p className="text-sm italic mb-2 text-[var(--color-text-soft)]">
                {publisher} — {new Date(date).toLocaleDateString()}
              </p>
              <p className="text-[var(--color-text-dark)] dark:text-[var(--color-text-soft)]">
                {summary}
              </p>
            </a>
          )
        )}
      </div>
    </section>
  );
};

export default PublicationsSection;
