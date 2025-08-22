import React from "react";
import type { AboutMe } from "../../../types/AboutMe";

interface ExtracurricularsSectionProps {
  aboutMe: AboutMe;
}

const ExtracurricularsSection: React.FC<ExtracurricularsSectionProps> = ({
  aboutMe,
}) => {
  return (
    <section className="mt-8 grid gap-6">
      <h2 className="text-3xl font-bold pb-2 border-b-2 text-[var(--color-accent-3)]">
        Extracurriculars
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {aboutMe.extracurriculars.map(({ title, description, year }, idx) => (
          <div
            key={idx}
            className="rounded-xl p-6 transform transition duration-300 hover:scale-[1.02] hover:shadow-lg shadow-md"
            style={{
              backgroundColor:
                idx % 2 === 0 ? "var(--color-bg-light)" : "var(--color-bg)",
            }}
          >
            <h3 className="font-semibold text-lg text-[var(--color-accent-1)] mb-2">
              {title}
            </h3>
            <p className="text-sm italic text-[var(--color-text-soft)] mb-3">
              {year}
            </p>
            <p className="text-[var(--color-text-dark)]">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExtracurricularsSection;
