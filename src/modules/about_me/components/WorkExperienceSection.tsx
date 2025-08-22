import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";
import type { AboutMe } from "../../../types/AboutMe";

interface WorkExperienceSectionProps {
  aboutMe: AboutMe;
}

const WorkExperienceSection: React.FC<WorkExperienceSectionProps> = ({
  aboutMe,
}) => {
  const [expandedWorkIndex, setExpandedWorkIndex] = useState<number | null>(
    null
  );

  return (
    <section className="space-y-8 mt-8">
      <h2 className="text-3xl font-bold flex items-center gap-3 text-[var(--color-accent-1)] border-b border-[var(--color-accent-2)] pb-2">
        <FontAwesomeIcon icon={faBriefcase} /> Work Experience
      </h2>

      {aboutMe.workExperience.map((work, i) => {
        const isExpanded = expandedWorkIndex === i;
        const roleText = work.position ?? work.responsibilities[0] ?? "N/A";

        const gradientBg =
          i % 2 === 0
            ? "bg-gradient-to-r from-[var(--color-accent-1)] to-[var(--color-accent-3)]"
            : "bg-gradient-to-r from-[var(--color-accent-3)] to-[var(--color-accent-1)]";

        return (
          <motion.article
            key={i}
            className={`rounded-3xl p-6 shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-[1.02]`}
            style={{ backgroundColor: "var(--color-bg-light)" }}
            onClick={() => setExpandedWorkIndex(isExpanded ? null : i)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-semibold text-[var(--color-accent-2)]">
                {work.position}
              </h3>
              <button
                aria-expanded={isExpanded}
                aria-label={`${
                  isExpanded ? "Collapse" : "Expand"
                } details for ${work.position}`}
                className="text-[var(--color-accent-1)] hover:text-[var(--color-accent-2)] transition"
                onClick={(e) => {
                  e.stopPropagation();
                  setExpandedWorkIndex(isExpanded ? null : i);
                }}
              >
                {isExpanded ? "▲" : "▼"}
              </button>
            </div>

            <p className="italic text-sm text-[var(--color-text-soft)] mb-4">
              {work.companyName} — {work.workPeriod.start} to{" "}
              {work.workPeriod.end ?? "Present"} — {work.location ?? "N/A"}
            </p>

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-4">
              <p className="text-[var(--color-text-dark)] dark:text-[var(--color-text-soft)]">
                <strong>Role:</strong> {roleText}
              </p>
              <div className="text-[var(--color-bg)] dark:text-[var(--color-bg)] text-sm rounded px-2 py-1 border border-[var(--color-text-soft)] dark:border-[var(--color-accent-1)] bg-[var(--color-text-soft)] dark:bg-[var(--color-accent-1)]">
                {work.techStack.map((tech, idx) => (
                  <motion.span
                    key={idx}
                    className="text-[var(--color-bg)] text-sm rounded px-2 py-1 "
                    whileHover={{
                      scale: 1.1,
                      backgroundColor: "var(--color-accent-1)",
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  className="space-y-6 text-[var(--color-text-dark)] dark:text-[var(--color-text-soft)]"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-6">
                    <div className="sm:w-1/2">
                      <h4 className="font-semibold mb-2 text-[var(--color-accent-1)]">
                        Projects
                      </h4>
                      <ul className="list-disc list-inside">
                        {work.projectsWorkedOn.length > 0 ? (
                          work.projectsWorkedOn.map((p, idx) => (
                            <li key={idx}>
                              {p.link ? (
                                <a
                                  href={p.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[var(--color-accent-2)] hover:underline"
                                >
                                  {p.name}
                                </a>
                              ) : (
                                p.name
                              )}
                            </li>
                          ))
                        ) : (
                          <li>N/A</li>
                        )}
                      </ul>
                    </div>

                    <div className="sm:w-1/2">
                      <h4 className="font-semibold mb-2 text-[var(--color-accent-1)]">
                        Responsibilities
                      </h4>
                      <ul className="list-disc list-inside">
                        {work.responsibilities.map((r, idx) => (
                          <li key={idx}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-[var(--color-accent-1)]">
                      Skills Gained
                    </h4>
                    <ul className="list-disc list-inside">
                      {work.skillsGained.map((skill, idx) => (
                        <li key={idx}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        );
      })}
    </section>
  );
};

export default WorkExperienceSection;
