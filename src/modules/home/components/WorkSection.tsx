import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCode,
  FaLaptopCode,
  FaProjectDiagram,
  FaTools,
} from "react-icons/fa";

interface WorkSectionProps {
  iconOpacity?: number;
  iconBlur?: number;
}

const allProjects = [
  { id: "p-001", title: "Windplan" },
  { id: "p-002", title: "Uniflow" },
  { id: "p-003", title: "Wanderlust" },
  { id: "cp-001", title: "Brac Social" },
  { id: "cp-002", title: "SuperCard" },
  { id: "cp-003", title: "Penny Perfect" },
  { id: "cp-004", title: "Klock-in" },
  { id: "r-001", title: "Research Project" },
];

const gradients = [
  "linear-gradient(135deg,#64b4ab,#cb4948)",
  "linear-gradient(135deg,#cb4948,#be915d)",
  "linear-gradient(135deg,#be915d,#e2b1a1)",
  "linear-gradient(135deg,#e2b1a1,#e0af39)",
  "linear-gradient(135deg,#64b4ab,#be915d)",
  "linear-gradient(135deg,#cb4948,#e2b1a1)",
  "linear-gradient(135deg,#be915d,#64b4ab)",
  "linear-gradient(135deg,#e0af39,#cb4948)",
];

const backgroundIcons = [
  <FaCode key="1" />,
  <FaLaptopCode key="2" />,
  <FaProjectDiagram key="3" />,
  <FaTools key="4" />,
];

const WorkSection: React.FC<WorkSectionProps> = ({
  iconOpacity = 0.8,
  iconBlur = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  const [iconPositions, setIconPositions] = useState(
    backgroundIcons.map(() => ({
      top: Math.random() * 80,
      left: Math.random() * 80,
      rotate: Math.random() * 360,
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setIconPositions(
        backgroundIcons.map(() => ({
          top: Math.random() * 80,
          left: Math.random() * 80,
          rotate: Math.random() * 360,
        }))
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const handleScroll = () => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const containerCenter = containerRect.top + containerRect.height / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    itemRefs.current.forEach((el, index) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const itemCenter = rect.top + rect.height / 2;
      const distance = Math.abs(containerCenter - itemCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setFocusedIndex(closestIndex);

    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      const targetEl = itemRefs.current[closestIndex];
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 150);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    handleScroll();
    container.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  return (
    <section
      id="work"
      className="relative min-h-screen flex items-center px-4 sm:px-8 md:px-16 overflow-x-hidden bg-[var(--color-bg-light)]"
    >
      {/* Background icons */}
      {backgroundIcons.map((icon, index) => {
        const pos = iconPositions[index];
        return (
          <div
            key={index}
            className="absolute text-[150px] sm:text-[180px] md:text-[200px] text-[var(--color-accent-4)] transition-all duration-[4000ms] ease-in-out"
            style={{
              top: `${pos.top}%`,
              left: `${pos.left}%`,
              transform: `rotate(${pos.rotate}deg)`,
              opacity: iconOpacity,
              filter: `blur(${iconBlur}px)`,
            }}
          >
            {icon}
          </div>
        );
      })}

      {/* Work label */}
      <div className="hidden md:flex flex-col justify-center pr-6">
        <span className="text-5xl sm:text-6xl md:text-8xl font-heading font-bold text-[var(--color-accent-2)] tracking-widest rotate-[-90deg] origin-center">
          Work
        </span>
      </div>

      {/* Scrollable project list */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto scrollbar-hide py-10 sm:py-14 md:py-20 mr-4 md:mr-9 rounded-3xl bg-[var(--color-bg-light)] shadow-lg shadow-gray-600/30"
        style={{ height: "60vh", paddingTop: "40vh", paddingBottom: "40vh" }}
      >
        {allProjects.map((project, index) => {
          const gradient = gradients[index % gradients.length];
          const isFocused = focusedIndex === index;

          const fontSize = isFocused
            ? "text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
            : "text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl";

          return (
            <Link
              key={project.id}
              to={`/work/${project.id}`}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`block w-full text-center rounded-md font-extrabold transition-all duration-500 bg-glass ${fontSize}`}
              style={{
                backgroundColor: "transparent",
                color: "transparent",
                backgroundImage: gradient,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                paddingTop: 16,
                paddingBottom: 16,
                height: isFocused ? 200 : 160,
                transform: isFocused ? "scale(1.05)" : "scale(0.95)",
                filter: isFocused ? "none" : "blur(1px) opacity(0.6)",
                boxShadow: isFocused ? "0 20px 40px rgba(0,0,0,0.25)" : "none",
              }}
            >
              {project.title}
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default WorkSection;
