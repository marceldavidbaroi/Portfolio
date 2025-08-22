import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faComments,
  faHeadphones,
  faPenFancy,
  faBookOpen,
} from "@fortawesome/free-solid-svg-icons";

import type { AboutMe } from "../../../types/AboutMe";

interface SpokenLanguagesSectionProps {
  aboutMe: AboutMe;
}

// Skill icons for spoken languages proficiency
const skillIcons = [
  { key: "speaking", label: "Speaking", icon: faComments },
  { key: "listening", label: "Listening", icon: faHeadphones },
  { key: "writing", label: "Writing", icon: faPenFancy },
  { key: "reading", label: "Reading", icon: faBookOpen },
];

const SpokenLanguagesSection: React.FC<SpokenLanguagesSectionProps> = ({
  aboutMe,
}) => {
  return (
    <section className="space-y-6 mt-8">
      <h2 className="text-3xl font-bold text-[var(--color-accent-2)] border-b-2 border-[var(--color-accent-2)] pb-2 mb-6">
        Spoken Languages
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {aboutMe.spokenLanguages.map((lang, idx) => (
          <div
            key={lang.name}
            className={`p-6 rounded-xl shadow-md transform transition duration-300 hover:scale-[1.02] hover:shadow-lg
              ${
                idx % 2 === 0
                  ? "bg-[var(--color-bg-light)] dark:bg-[var(--color-bg-light)]"
                  : "bg-[var(--color-bg)] dark:bg-[var(--color-bg)]"
              }`}
            style={{ willChange: "transform, box-shadow" }}
          >
            <h3 className="font-semibold text-lg mb-4 text-[var(--color-text-dark)]">
              {lang.name}
            </h3>

            <div className="grid grid-cols-4 gap-4 text-center">
              {skillIcons.map(({ key, label, icon }) => (
                <div key={key} className="flex flex-col items-center">
                  <FontAwesomeIcon
                    icon={icon}
                    className="text-[var(--color-accent-1)] text-xl mb-1"
                    title={label}
                  />
                  <progress
                    className="w-full h-3 rounded-md overflow-hidden"
                    max={100}
                    value={lang[key]}
                    style={{ accentColor: "var(--color-accent-1)" }}
                  />
                  <span className="text-xs mt-1 text-[var(--color-text-soft)]">
                    {lang[key]}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpokenLanguagesSection;
