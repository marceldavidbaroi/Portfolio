import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaBuilding, FaFlask } from "react-icons/fa"; // user, company, research

interface WorkItem {
  id: string;
  title: string;
  shortDescription: string;
  stack: string[];
  type: string;
  associatedWithCompany: boolean;
}

interface Props {
  items: WorkItem[];
}

const ProjectList: React.FC<Props> = ({ items }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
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

    handleScroll(); // initial focus
    container.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="space-y-8 px-4 py-[200px] overflow-y-auto max-h-screen scrollbar-hide"
    >
      {items.map((item, index) => (
        <Link
          to={`/work/${item.id}`}
          key={item.id}
          ref={(el) => (itemRefs.current[index] = el)}
          className={`
            relative block p-8 rounded-3xl transition-all duration-500
            ${
              focusedIndex === index
                ? "scale-105 shadow-2xl bg-glass border border-[var(--color-accent-2)]"
                : "scale-95 opacity-60 hover:opacity-100 hover:shadow-lg hover:scale-100 bg-[var(--color-bg-light)]"
            }
          `}
        >
          {/* Animated background gradient stripe */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[var(--color-accent-1)] to-[var(--color-accent-5)] opacity-10 pointer-events-none animate-pulse-slow"></div>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[var(--color-text-dark)] mb-3 relative z-10">
            {item.title}
          </h2>

          {/* Type + Stack */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-soft)] mb-2 relative z-10">
            <span className="flex items-center gap-1 italic">
              {item.type === "personal" && (
                <FaUser className="text-[var(--color-accent-1)]" />
              )}
              {item.type === "company" && (
                <FaBuilding className="text-[var(--color-accent-2)]" />
              )}
              {item.type === "research" && (
                <FaFlask className="text-[var(--color-accent-3)]" />
              )}
            </span>

            {item.stack.map((tech) => (
              <span
                key={tech}
                className="bg-[var(--color-accent-2)] text-white px-2 py-1 rounded text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-sm text-[var(--color-text-dark)] max-w-prose relative z-10">
            {item.shortDescription}
          </p>
        </Link>
      ))}

      <style>
        {`
          @keyframes pulse-slow {
            0%, 100% { opacity: 0.1; transform: scale(1); }
            50% { opacity: 0.15; transform: scale(1.02); }
          }
          .animate-pulse-slow {
            animation: pulse-slow 5s infinite ease-in-out;
          }
        `}
      </style>
    </div>
  );
};

export default ProjectList;
