import React, { useState, useEffect, useRef } from "react";
import type { PersonalProject } from "../../../types/PersonalProjectDetails";
import {
  FaLink,
  FaInfoCircle,
  FaTasks,
  FaClipboardList,
  FaCogs,
  FaBolt,
  FaBookOpen,
  FaLightbulb,
  FaBuilding,
} from "react-icons/fa";

// Reusable hook for scroll fade-in
const useScrollFadeIn = () => {
  const [isVisible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target); // Animate once
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

// Chip color groups
const groupColors = {
  tech: "bg-gradient-to-r from-blue-400 to-cyan-500 text-white",
  contrib: "bg-gradient-to-r from-purple-400 to-indigo-500 text-white",
};

const PersonalProjectDetails: React.FC<{ project: PersonalProject }> = ({
  project,
}) => {
  const [modalImage, setModalImage] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headingClass =
    "text-2xl font-bold mb-4 flex items-center gap-2 border-b-2 border-[var(--color-accent-1)] pb-2 text-[var(--color-accent-1)]";

  const fadeInClass = (isVisible: boolean) =>
    `transition-all duration-700 ease-out transform ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    }`;

  const SectionWrapper: React.FC<{ children: React.ReactNode }> = ({
    children,
  }) => {
    const { ref, isVisible } = useScrollFadeIn();
    return (
      <div ref={ref} className={fadeInClass(isVisible)}>
        {children}
      </div>
    );
  };

  return (
    <>
      {/* Banner */}
      <div
        className={`fixed top-0 left-0 w-full h-screen z-40 flex flex-col justify-end items-center transition-all duration-700 ease-in-out overflow-y-auto ${
          scrolled
            ? "opacity-0 scale-95 -translate-y-10 pointer-events-none"
            : "opacity-100 scale-100"
        }`}
        style={{ backgroundColor: "var(--color-bg)" }}
      >
        <h1
          className="font-extrabold tracking-wide mb-40 text-center max-w-6xl w-full break-words leading-tight text-[10vw] sm:text-[8vw] md:text-[6vw] lg:text-[5vw] xl:text-[4vw] text-transparent bg-clip-text"
          style={{
            backgroundImage:
              "linear-gradient(90deg, var(--color-accent-1), var(--color-accent-2))",
          }}
        >
          {project.title}
        </h1>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 pt-[100vh] pb-20 space-y-16 relative z-10">
        {/* Links */}
        <SectionWrapper>
          <section className="flex flex-wrap items-center gap-4 font-semibold text-[var(--color-accent-1)]">
            <FaLink className="w-6 h-6" />
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline transition-colors"
              >
                GitHub
              </a>
            )}
            {project.liveLinks?.map((link, idx) => (
              <a
                key={idx}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline transition-colors"
              >
                Live {idx + 1}
              </a>
            ))}
          </section>
        </SectionWrapper>
        {/* Project Overview */}
        <SectionWrapper>
          <section className="space-y-6 pb-6">
            <h2 className={headingClass}>
              <FaInfoCircle className="w-6 h-6" /> Project Overview
            </h2>
            <p className="text-[var(--color-text-soft)]">
              {project.longDescription}
            </p>
          </section>
        </SectionWrapper>
        {/* Project Screenshots */}
        {project.images.length > 0 && (
          <SectionWrapper>
            <section>
              <h3 className={headingClass}>
                <FaInfoCircle className="w-6 h-6" /> Project Screenshots
              </h3>
              <div className="overflow-x-auto scrollbar-hide">
                <div className="flex gap-4 py-2">
                  {project.images.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`Screenshot ${i + 1}`}
                      className="object-cover w-64 h-40 rounded-2xl shadow-md transform hover:scale-110 hover:-rotate-1 transition-all cursor-pointer"
                      onClick={() => setModalImage(src)}
                    />
                  ))}
                </div>
              </div>
            </section>
          </SectionWrapper>
        )}
        {/* Problem & Reason */}
        <SectionWrapper>
          <section className="grid md:grid-cols-2 gap-8">
            <div className="p-5 rounded-2xl bg-glass shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <h3 className={headingClass}>
                <FaClipboardList className="w-6 h-6" /> Problem Solved
              </h3>
              <p className="text-[var(--color-text-soft)]">
                {project.problemSolved}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-glass shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <h3 className={headingClass}>
                <FaTasks className="w-6 h-6" /> Reason to Build
              </h3>
              <p className="text-[var(--color-text-soft)]">
                {project.reasonToBuild}
              </p>
            </div>
          </section>
        </SectionWrapper>
        {/* Tech Stack & Role */}
        <SectionWrapper>
          <section className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className={headingClass}>
                <FaCogs className="w-6 h-6" /> Tech Stack
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className={`px-4 py-1 rounded-full font-semibold cursor-default shadow-md hover:scale-105 transform transition ${groupColors.tech}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className={headingClass}>
                <FaTasks className="w-6 h-6" /> My Role
              </h3>
              <p className="text-[var(--color-text-soft)]">{project.role}</p>
            </div>
          </section>
        </SectionWrapper>
        {/* Features */}
        <SectionWrapper>
          {/* Feature Images */}
          <section>
            <ul className="space-y-6">
              {project.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="p-6 rounded-2xl bg-glass shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-transparent"
                >
                  <div className="flex flex-col md:flex-row items-start gap-4">
                    {feature.images && feature.images.length > 0 && (
                      <img
                        src={feature.images[0]}
                        alt={feature.name}
                        className="w-full md:w-48 h-32 object-cover rounded-md border border-gray-300 shadow-sm cursor-pointer"
                        onClick={() => setModalImage(feature.images[0])}
                      />
                    )}
                    <div>
                      <h4 className="font-semibold text-xl mb-1">
                        {feature.name}
                      </h4>
                      <p className="text-[var(--color-text-soft)]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </SectionWrapper>
        {/* Lessons, Challenges, Skills, Future, Company */}
        <SectionWrapper>
          <section className="grid md:grid-cols-4 gap-8">
            <div className="p-5 rounded-2xl bg-glass shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <h3 className={headingClass}>
                <FaBookOpen className="w-6 h-6" /> Lessons Learned
              </h3>
              <ul className="list-disc list-inside space-y-2 text-[var(--color-text-soft)]">
                {project.lessonsLearned.map((lesson, idx) => (
                  <li key={idx}>{lesson}</li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-glass shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <h3 className={headingClass}>
                <FaBolt className="w-6 h-6" /> Challenges Faced
              </h3>
              <ul className="list-disc list-inside space-y-2 text-[var(--color-text-soft)]">
                {project.challengesFaced.map((challenge, idx) => (
                  <li key={idx}>{challenge}</li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-glass shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <h3 className={headingClass}>
                <FaLightbulb className="w-6 h-6" /> Skills Gained
              </h3>
              <ul className="list-disc list-inside space-y-2 text-[var(--color-text-soft)]">
                {project.skillsGained.map((skill, idx) => (
                  <li key={idx}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-glass shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <h3 className={headingClass}>
                <FaBuilding className="w-6 h-6" /> Company
              </h3>
              {project.associatedWithCompany ? (
                <p className="text-[var(--color-text-soft)]">
                  {project.companyName ?? "Company Name Not Provided"}
                </p>
              ) : (
                <p className="text-[var(--color-text-soft)] italic">
                  Not associated with a company
                </p>
              )}
            </div>
          </section>
        </SectionWrapper>
        {/* Future Plan */}
        {project.futurePlan && (
          <SectionWrapper>
            <div className="p-5 rounded-2xl bg-glass shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <h3 className={headingClass}>
                <FaInfoCircle className="w-6 h-6" /> Future Plan
              </h3>
              <p className="text-[var(--color-text-soft)]">
                {project.futurePlan}
              </p>
            </div>
          </SectionWrapper>
        )}
      </div>

      {/* Modal Image Preview */}
      {modalImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex justify-center items-center animate-fadeIn"
          onClick={() => setModalImage(null)}
        >
          <img
            src={modalImage}
            alt="Preview"
            className="max-w-full max-h-full rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute top-6 right-6 text-white text-4xl font-bold hover:text-red-500"
            onClick={() => setModalImage(null)}
          >
            &times;
          </button>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from {opacity:0;} to {opacity:1;} }
        .animate-fadeIn { animation:fadeIn 0.2s ease-in-out forwards; }
      `}</style>
    </>
  );
};

export default PersonalProjectDetails;
