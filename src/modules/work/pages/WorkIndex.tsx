import React, { useState, useEffect } from "react";
import ProjectList from "../components/ProjectList";
import { allProjects } from "../../../data/projects/Index";
import type { PersonalProject } from "../../../types/PersonalProjectDetails";
import PageTransition from "../../common/components/PageTransition";

import {
  FaCode,
  FaLaptopCode,
  FaProjectDiagram,
  FaTools,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const projectIds = [
  "p-001",
  "p-002",
  "p-003",
  "cp-001",
  "cp-002",
  "cp-003",
  "cp-004",
  "r-001",
];

const WorkIndex: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string | null>("all");
  const [floatingIcons, setFloatingIcons] = useState(
    Array.from({ length: 8 }).map(() => ({
      top: Math.random() * 80,
      left: Math.random() * 80,
      rotate: Math.random() * 360,
      icon: [FaCode, FaLaptopCode, FaProjectDiagram, FaTools][
        Math.floor(Math.random() * 4)
      ],
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setFloatingIcons((icons) =>
        icons.map((icon) => ({
          ...icon,
          top: Math.random() * 80,
          left: Math.random() * 80,
          rotate: Math.random() * 360,
        }))
      );
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const handleTypeSelect = (type: string | null) => setSelectedType(type);

  const allSelectedProjects = projectIds
    .map((id) => {
      const project = Object.values(allProjects).find((p) => p.id === id) as
        | PersonalProject
        | undefined;
      if (!project) return null;
      const { title, type, associatedWithCompany, stack, shortDescription } =
        project;
      return {
        id,
        title,
        type,
        associatedWithCompany,
        stack,
        shortDescription,
      };
    })
    .filter(Boolean);

  const filteredProjects =
    selectedType === "all"
      ? allSelectedProjects
      : allSelectedProjects.filter((project) => project.type === selectedType);

  return (
    <PageTransition>
      <div className="relative w-full min-h-screen overflow-hidden bg-[var(--color-bg-light)] px-4 md:px-6 lg:px-16">
        {/* Floating Background Icons */}
        {floatingIcons.map((iconData, idx) => {
          const IconComponent = iconData.icon;
          return (
            <motion.div
              key={idx}
              className="absolute text-[4rem] sm:text-[5rem] md:text-[6rem] text-[var(--color-accent-4)] opacity-20"
              style={{
                top: `${iconData.top}%`,
                left: `${iconData.left}%`,
              }}
              animate={{ rotate: iconData.rotate }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            >
              <IconComponent />
            </motion.div>
          );
        })}

        <div className="flex flex-col md:flex-row h-screen">
          {/* Left Bottom Glass Info Card - only for md and above */}
          <div className="hidden md:flex md:w-1/4 justify-start items-end px-4 pb-6 md:pb-12 relative z-10">
            <div className="bg-glass p-6 rounded-3xl shadow-xl w-full max-w-sm">
              <h1 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-[var(--color-text-dark)] dark:text-[var(--color-text-dark)]">
                My Projects
              </h1>
              <div className="flex flex-wrap gap-2 mb-4">
                {["all", "personal", "company", "research"].map((type) => (
                  <button
                    key={type}
                    onClick={() => handleTypeSelect(type)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 capitalize ${
                      selectedType === type
                        ? "bg-gradient-to-r from-[var(--color-accent-1)] to-[var(--color-accent-5)] text-white shadow-md"
                        : "bg-[var(--color-bg-light)] text-[var(--color-text-dark)] border border-[var(--color-text-soft)] hover:shadow-md hover:scale-105"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              <p className="text-sm text-[var(--color-text-soft)]">
                Explore my personal and professional projects, showcasing skills
                in full-stack development, design, and modern web tools.
              </p>
            </div>
          </div>

          {/* Right Column - Project List */}
          <div className="md:w-3/4 overflow-y-auto scrollbar-hide p-6 md:p-12 relative z-10">
            {/* Filter buttons for small/medium screens - fixed on top */}
            <div className="bg-glass flex justify-center flex-wrap gap-2 p-4 mt-10 sm:mt-0 fixed top-0 left-0 w-full z-50 md:hidden bg-[var(--color-bg-light)] shadow-lg rounded-b-xl">
              {["all", "personal", "company", "research"].map((type) => (
                <button
                  key={type}
                  onClick={() => handleTypeSelect(type)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 capitalize ${
                    selectedType === type
                      ? "bg-gradient-to-r from-[var(--color-accent-1)] to-[var(--color-accent-5)] text-white shadow-md"
                      : "bg-[var(--color-bg-light)] text-[var(--color-text-dark)] border border-[var(--color-text-soft)] hover:shadow-md hover:scale-105"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedType} // re-animate when filter changes
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <ProjectList items={filteredProjects} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default WorkIndex;
