import React, { useState } from "react";
import type { AboutMe } from "../../../types/AboutMe";

interface VolunteeringSectionProps {
  aboutMe: AboutMe;
}

const VolunteeringSection: React.FC<VolunteeringSectionProps> = ({
  aboutMe,
}) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section className="space-y-8 mt-8">
      <h2 className="text-3xl font-bold pb-2 text-[var(--color-accent-2)] border-b-2 border-[var(--color-accent-2)]">
        Volunteering
      </h2>

      <ul className="space-y-6">
        {aboutMe.volunteering.map(
          ({ organization, role, start, end, description }, idx) => {
            const isExpanded = expandedIndex === idx;
            const bgClass =
              idx % 2 === 0
                ? "bg-gradient-to-r from-[var(--color-accent-4)] to-[var(--color-accent-5)]"
                : "bg-gradient-to-r from-[var(--color-accent-1)] to-[var(--color-accent-3)]";

            return (
              <li
                key={idx}
                className={`rounded-xl p-6 shadow-md transition-transform duration-300 hover:scale-[1.02] cursor-pointer overflow-hidden ${bgClass} text-[var(--color-bg)]`}
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-semibold">{role}</h3>
                    <p className="text-sm italic">
                      {organization} ({start} — {end})
                    </p>
                  </div>
                  <button className="text-[var(--color-bg)] text-lg font-bold">
                    {isExpanded ? "▲" : "▼"}
                  </button>
                </div>

                <div
                  className={`mt-4 text-[var(--color-bg)] transition-[max-height,opacity] duration-500 ease-in-out overflow-hidden ${
                    isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p>{description}</p>
                </div>
              </li>
            );
          }
        )}
      </ul>
    </section>
  );
};

export default VolunteeringSection;
