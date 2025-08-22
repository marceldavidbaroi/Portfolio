import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";

import type { AboutMe } from "../../../types/AboutMe";

interface EducationSectionProps {
  aboutMe: AboutMe;
}

const EducationSection: React.FC<EducationSectionProps> = ({ aboutMe }) => {
  return (
    <section className="mt-8">
      <h2 className="text-3xl font-bold flex items-center gap-3 text-[var(--color-accent-3)] border-b-2 pb-2 mb-6">
        <FontAwesomeIcon icon={faGraduationCap} />
        Education
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {aboutMe.education.map((edu, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row items-start md:items-center gap-4 rounded-xl p-6 transform transition duration-300 hover:scale-[1.02] hover:shadow-lg bg-glass  "
            style={{
              backgroundColor:
                i % 2 === 0 ? "var(--color-bg-light)" : "var(--color-bg)",
            }}
          >
            {/* Institution Logo */}
            {edu.image && (
              <img
                src={edu.image}
                alt={`${edu.institutionName} logo`}
                className="w-20 h-20 object-contain rounded-md shadow-sm flex-shrink-0"
              />
            )}

            {/* Details */}
            <div className="flex-1">
              <p className="text-2xl font-extrabold text-[var(--color-text-dark)]">
                {edu.degreeName}
              </p>

              {edu.institutionLink ? (
                <a
                  href={edu.institutionLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-semibold text-[var(--color-accent-1)] hover:underline"
                >
                  {edu.institutionName}
                </a>
              ) : (
                <p className="text-xl font-semibold text-[var(--color-text-soft)]">
                  {edu.institutionName}
                </p>
              )}

              <p className="text-md text-[var(--color-text-soft)] mt-1 flex flex-wrap items-center gap-2">
                ({edu.year.start} - {edu.year.end})
                {edu.grade && (
                  <span className="text-[var(--color-bg)] bg-[var(--color-accent-2)] px-2 py-0.5 rounded">
                    {edu.grade}
                  </span>
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
