import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

import type { AboutMe } from "../../../types/AboutMe";

const SkillsIcon = () => <FontAwesomeIcon icon={faHeart} />;

interface HobbiesInterestsSectionProps {
  aboutMe: AboutMe;
}

const HobbiesInterestsSection: React.FC<HobbiesInterestsSectionProps> = ({
  aboutMe,
}) => {
  return (
    <section className="grid md:grid-cols-2 gap-8 mt-8">
      {/* Hobbies */}
      <div
        className="rounded-xl p-6 transform transition duration-300 hover:scale-[1.02] hover:shadow-lg"
        style={{
          backgroundColor: "var(--color-bg-light)",
          border: "1px solid var(--color-accent-1)",
        }}
      >
        <h2 className="text-3xl font-bold flex items-center gap-3 text-[var(--color-accent-1)] border-b-2 border-[var(--color-accent-1)] pb-2 mb-4">
          <SkillsIcon />
          Hobbies
        </h2>
        <div className="flex flex-wrap gap-3">
          {aboutMe.hobbies.map((hobby, i) => (
            <span
              key={i}
              className="px-4 py-1 rounded-full text-white text-sm font-medium cursor-default select-none transition transform hover:scale-105"
              style={{
                background: `linear-gradient(135deg, var(--color-accent-1) 0%, var(--color-accent-2) 100%)`,
              }}
            >
              {hobby}
            </span>
          ))}
        </div>
      </div>

      {/* Interests */}
      <div
        className="rounded-xl p-6 transform transition duration-300 hover:scale-[1.02] hover:shadow-lg"
        style={{
          backgroundColor: "var(--color-bg)",
          border: "1px solid var(--color-accent-2)",
        }}
      >
        <h2 className="text-3xl font-bold flex items-center gap-3 text-[var(--color-accent-2)] border-b-2 border-[var(--color-accent-2)] pb-2 mb-4">
          <SkillsIcon />
          Interests
        </h2>
        <div className="flex flex-wrap gap-3">
          {aboutMe.interests.map((interest, i) => (
            <span
              key={i}
              className="px-4 py-1 rounded-full text-white text-sm font-medium cursor-default select-none transition transform hover:scale-105"
              style={{
                background: `linear-gradient(135deg, var(--color-accent-2) 0%, var(--color-accent-3) 100%)`,
              }}
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HobbiesInterestsSection;
