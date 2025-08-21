import React from "react";

const sections = ["hero", "work", "about", "contact"];

const SidebarNav: React.FC = () => {
  return (
    <nav className="fixed top-1/2 left-4 transform -translate-y-1/2 z-50 flex flex-col space-y-4">
      {sections.map((section) => (
        <a
          key={section}
          href={`#${section}`}
          className="w-4 h-4 rounded-full bg-[var(--color-accent-1)] hover:bg-[var(--color-accent-2)] transition-colors"
        />
      ))}
    </nav>
  );
};

export default SidebarNav;
