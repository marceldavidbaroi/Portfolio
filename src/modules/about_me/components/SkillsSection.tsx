import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode, faBrain, faTools } from "@fortawesome/free-solid-svg-icons";

import type { AboutMe } from "../../../types/AboutMe";

interface SkillsSectionProps {
  aboutMe: AboutMe;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ aboutMe }) => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: faCode,
      skills: aboutMe.skills.languages,
    },
    {
      title: "Soft Skills",
      icon: faBrain,
      skills: aboutMe.skills.softSkills,
    },
    {
      title: "Hard Skills",
      icon: faTools,
      skills: aboutMe.skills.hardSkills,
    },
  ];

  return (
    <section className="space-y-6 mt-8">
      <h2 className="text-3xl font-bold flex items-center gap-3 text-[var(--color-accent-2)] border-b-2 border-[var(--color-accent-2)] pb-2">
        <FontAwesomeIcon icon={faTools} />
        Skills Summary
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {skillCategories.map(({ title, icon, skills }, idx) => (
          <div
            key={title}
            className={`p-6 rounded-xl shadow-lg transform transition duration-300 hover:scale-[1.02] ${
              idx % 2 === 0
                ? "bg-gradient-to-br from-[var(--color-accent-1)] to-[var(--color-accent-3)] text-[var(--color-bg)]"
                : "bg-gradient-to-br from-[var(--color-accent-4)] to-[var(--color-accent-5)] text-[var(--color-bg)]"
            }`}
          >
            <h3 className="flex items-center gap-2 font-semibold text-xl mb-4">
              <FontAwesomeIcon icon={icon} />
              {title}
            </h3>

            <ul className="space-y-4">
              {skills.map(({ name, level }) => (
                <li key={name} className="space-y-1">
                  <div className="flex justify-between items-center font-semibold">
                    <span>{name}</span>
                    <span>{level}%</span>
                  </div>
                  <div className="w-full bg-[rgba(255,255,255,0.2)] rounded-full h-3 overflow-hidden">
                    <div
                      className="h-3 rounded-full transition-all duration-1000 ease-in-out"
                      style={{
                        width: `${level}%`,
                        background:
                          "linear-gradient(90deg, var(--color-accent-2), var(--color-accent-5))",
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
