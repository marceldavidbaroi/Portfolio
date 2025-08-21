import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";

// Font Awesome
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

  // Dark mode effect
  useEffect(() => {
    if (dark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [dark]);

  // Scroll to top when navigating to /home
  useEffect(() => {
    if (location.pathname === "/home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname]);

  const handleHomeClick = () => {
    if (location.pathname !== "/home") {
      navigate("/home");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div
      className="flex min-h-screen font-body font-normal overflow-x-hidden"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      {/* Sidebar */}
      <nav
        className="fixed top-0 left-0 right-0 h-12 sm:h-screen sm:w-12 flex flex-row sm:flex-col items-center justify-between px-4 sm:py-4 z-50 rounded-xl"
        style={{
          backgroundColor: "var(--glass-bg)",
          border: "1px solid var(--glass-border)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Home Logo */}
        <div className="flex items-center justify-center w-full sm:w-auto mb-2">
          <button
            onClick={handleHomeClick}
            className="text-[var(--color-accent-1)] hover:text-[var(--color-accent-2)] transition-colors mb-5"
            title="Home"
          >
            <FontAwesomeIcon icon={faHome} size="lg" />
          </button>
        </div>

        {/* Divider */}
        <div className="block sm:hidden w-px h-6 bg-[var(--color-accent-2)] mx-2"></div>

        {/* Navigation */}
        <div className="flex flex-row sm:flex-col items-center justify-center space-x-4 sm:space-x-0 sm:space-y-8 w-full sm:w-auto">
          {["Work", "About", "Contact"].map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              className={`text-[var(--color-accent-1)] font-heading font-bold hover:text-[var(--color-accent-2)] transition-colors
              ${
                location.pathname === "/" + item.toLowerCase()
                  ? "underline decoration-[var(--color-accent-5)]"
                  : ""
              }
              writing-vertical sm:rotate-270`}
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Bottom section */}
        <div className="flex flex-row sm:flex-col items-center mt-auto space-x-4 sm:space-x-0 sm:space-y-4">
          <div className="select-none text-[8px] sm:text-base whitespace-nowrap writing-vertical sm:rotate-270 text-soft">
            © 2025
          </div>

          <button
            onClick={() => setDark(!dark)}
            className="p-1 text-[var(--color-accent-1)] border border-[var(--color-accent-1)] rounded select-none hover:bg-[var(--color-accent-1)] hover:text-[var(--color-bg)] transition-colors duration-300"
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
            type="button"
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow min-h-screen w-full sm:ml-0 md:ml-0 lg:ml-0 xl:ml-0 px-0 sm:px-0 md:px-0">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
