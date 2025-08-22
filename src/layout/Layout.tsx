import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";

const SunIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <circle cx="12" cy="12" r={5} />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 1v2m0 18v2m11-11h-2M3 12H1m16.95 6.95l-1.414-1.414M6.464 6.464L5.05 5.05m12.728 0l-1.414 1.414M6.464 17.536l-1.414 1.414"
    />
  </svg>
);

const MoonIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="currentColor"
    viewBox="0 0 24 24"
    stroke="none"
  >
    <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
  </svg>
);

const Layout: React.FC = () => {
  const [dark, setDark] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (dark) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
  }, [dark]);

  useEffect(() => {
    if (location.pathname === "/home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname]);

  const handleHomeClick = () => {
    if (location.pathname !== "/home") navigate("/home");
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="transition-colors duration-500 flex flex-col sm:flex-row min-h-screen font-body font-normal overflow-x-hidden bg-[var(--color-bg)] text-[var(--color-text-dark)] dark:text-[var(--color-text-dark)]">
      {/* Sidebar / Top Nav */}
      <nav className="fixed top-0 left-0 w-full sm:w-12 sm:h-screen flex flex-row sm:flex-col items-center justify-between px-4 py-2 sm:py-4 bg-[var(--glass-bg)] border border-[var(--glass-border)] backdrop-blur-md z-50 rounded-b-xl sm:rounded-xl">
        {/* Home Button */}
        <div className="flex items-center justify-center w-full sm:w-auto mb-2">
          <button
            onClick={handleHomeClick}
            className="text-[var(--color-accent-1)] dark:text-[var(--color-accent-1)] hover:text-[var(--color-accent-2)] transition-colors"
            title="Home"
          >
            <FontAwesomeIcon icon={faHome} size="lg" />
          </button>
        </div>

        {/* Divider - only small screen */}
        <div className="block sm:hidden w-px h-6 bg-[var(--color-accent-2)] mx-2"></div>

        {/* Navigation */}
        {/* Navigation */}
        <div
          className={`
    flex flex-row sm:flex-col 
    items-center justify-center 
    gap-2 sm:gap-12 
    w-full sm:w-auto mt-2 sm:mt-8
  `}
        >
          {["Work", "About", "Contact"].map((item) => {
            const isActive = location.pathname === "/" + item.toLowerCase();
            return (
              <Link
                key={item}
                to={`/${item.toLowerCase()}`}
                className={`
          relative text-[var(--color-accent-1)] dark:text-[var(--color-accent-1)]
          font-heading font-bold 
          hover:text-[var(--color-accent-2)] transition-colors
          py-1 px-2 flex items-center justify-center
          ${
            isActive
              ? "line-through decoration-[var(--color-accent-2)] decoration-2"
              : ""
          }
          text-sm sm:text-base sm:writing-vertical sm:rotate-270
        `}
              >
                {item}
              </Link>
            );
          })}
        </div>

        {/* Bottom / Right section */}
        <div className="flex flex-row sm:flex-col items-center mt-auto gap-4 sm:gap-4">
          <div className="select-none text-[10px] sm:text-base whitespace-nowrap writing-vertical sm:rotate-270 text-soft dark:text-[var(--color-text-soft)]">
            © 2025
          </div>
          <button
            onClick={() => setDark(!dark)}
            className="p-1 border border-[var(--color-accent-1)] rounded hover:bg-[var(--color-accent-1)] hover:text-[var(--color-bg)] transition-colors duration-300"
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
            type="button"
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow w-full sm:ml-0 mt-12 sm:mt-0 px-4 sm:px-0">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
