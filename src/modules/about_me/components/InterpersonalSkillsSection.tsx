import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserFriends } from "@fortawesome/free-solid-svg-icons";

import type { AboutMe } from "../../../types/AboutMe";

const RoleIcon = () => <FontAwesomeIcon icon={faUserFriends} />;

interface InterpersonalSkillsSectionProps {
  aboutMe: AboutMe;
}

const InterpersonalSkillsSection: React.FC<InterpersonalSkillsSectionProps> = ({
  aboutMe,
}) => {
  return (
    <section className="space-y-6 mt-8">
      <h2 className="text-3xl font-bold text-[var(--color-accent-2)] border-b-2 border-[var(--color-accent-2)] pb-2 mb-6 flex items-center gap-3">
        <RoleIcon />
        Interpersonal Skills
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {aboutMe.interpersonalSkills.map(({ name, description }, idx) => (
          <div
            key={name}
            className={`p-6 rounded-xl shadow-md transform transition duration-300 hover:scale-[1.02] hover:shadow-lg
              ${
                idx % 2 === 0
                  ? "bg-[var(--color-bg-light)] dark:bg-[var(--color-bg-light)]"
                  : "bg-[var(--color-bg)] dark:bg-[var(--color-bg)]"
              }`}
            style={{ willChange: "transform, box-shadow" }}
          >
            <strong className="text-[var(--color-accent-1)] text-lg">
              {name}
            </strong>
            {description && (
              <p className="italic mt-2 text-[var(--color-text-soft)]">
                {description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default InterpersonalSkillsSection;
