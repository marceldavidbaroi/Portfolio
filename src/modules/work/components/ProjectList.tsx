import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";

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

    // Optional: snap after scroll stops
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      const targetEl = itemRefs.current[closestIndex];
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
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
      className="space-y-6 px-4 py-[200px] overflow-y-auto max-h-screen scrollbar-hide"
    >
      {items.map((item, index) => (
        <Link
          to={`/work/${item.id}`}
          key={item.id}
          ref={(el) => (itemRefs.current[index] = el)}
          className={`
            block px-6 py-10 border-b border-[var(--color-text-soft)]
            transition-all duration-500 rounded-md
            ${
              focusedIndex === index
                ? "scale-105 shadow-xl"
                : "scale-95 opacity-50 blur-sm"
            }
          `}
        >
          {/* Title */}
          <h2 className="text-5xl sm:text-7xl font-bold text-[var(--color-text-dark)] mb-2">
            {item.title}
          </h2>

          {/* Company + Stack */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-text-soft)] mb-1">
            <span className="italic">{item.type}</span>
            {item.stack.map((tech) => (
              <span
                key={tech}
                className="bg-[var(--color-text-soft)] text-[var(--color-bg)] px-1.5 py-0.5 rounded text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-sm text-[var(--color-text-soft)] max-w-prose transition-opacity duration-500 ease-in-out">
            {item.shortDescription}
          </p>
        </Link>
      ))}
    </div>
  );
};

export default ProjectList;
