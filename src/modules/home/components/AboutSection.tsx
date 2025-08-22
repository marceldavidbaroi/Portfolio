import React from "react";
import aboutMe from "../../../data/About_me/Me";
import { FaLaptopCode, FaHeart, FaUserAlt } from "react-icons/fa";
import { MdOutlineInterests } from "react-icons/md";

const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-bg)] px-4 md:px-16 text-[var(--color-text-dark)]"
    >
      <h2 className="text-4xl md:text-5xl font-heading font-bold mb-12">
        About Me
      </h2>

      {/* Ticket Card */}
      <div className="relative w-full max-w-5xl bg-glass rounded-2xl overflow-hidden grid md:grid-cols-[1fr_auto_2fr] backdrop-blur-md">
        {/* Left: Image with gradient overlay */}
        <div className="flex items-center justify-center p-6 bg-gradient-to-br from-[var(--color-accent-1)]/40 to-[var(--color-accent-5)]/30">
          <img
            src={aboutMe.profileImage}
            alt="Profile"
            className="w-40 h-40 md:w-48 md:h-48 object-cover rounded-xl"
          />
        </div>

        {/* Divider with perforation */}
        <div className="hidden md:flex flex-col justify-between items-center px-2 relative">
          <div className="w-6 h-6 bg-[var(--color-bg)] rounded-full absolute -top-3"></div>
          <div className="h-full border-l-2 border-dashed border-[var(--color-accent-3)]"></div>
          <div className="w-6 h-6 bg-[var(--color-bg)] rounded-full absolute -bottom-3"></div>
        </div>

        {/* Right: Info */}
        <div className="p-8 space-y-6 flex flex-col justify-center">
          {/* Brief with icon */}
          <div className="flex items-start gap-3">
            <FaUserAlt className="text-[var(--color-accent-1)] mt-1" />
            <p className="text-base md:text-lg font-body leading-relaxed text-[var(--color-text-soft)]">
              {aboutMe.brief}
            </p>
          </div>

          {/* Tech Summary */}
          <div>
            <h4 className="flex items-center gap-2 font-subtitle font-semibold text-[var(--color-accent-1)] mb-2">
              <FaLaptopCode /> Tech Summary
            </h4>
            <div className="flex flex-wrap gap-2">
              {aboutMe.techSummary.map((tech: string, i: number) => (
                <span
                  key={i}
                  className="px-3 py-1 text-sm rounded-full bg-gradient-to-r from-[var(--color-accent-5)]/30 to-[var(--color-accent-3)]/30 text-[var(--color-text-dark)] font-medium hover:scale-105 transition-transform"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Hobbies */}
          <div>
            <h4 className="flex items-center gap-2 font-subtitle font-semibold text-[var(--color-accent-2)] mb-2">
              <FaHeart /> Hobbies
            </h4>
            <div className="flex flex-wrap gap-2">
              {aboutMe.hobbies.map((hobby: string, i: number) => (
                <span
                  key={i}
                  className="px-3 py-1 text-sm rounded-full bg-gradient-to-r from-[var(--color-accent-4)]/30 to-[var(--color-accent-2)]/30 text-[var(--color-text-dark)] hover:rotate-1 hover:scale-105 transition-all"
                >
                  {hobby}
                </span>
              ))}
            </div>
          </div>

          {/* Interests */}
          {aboutMe.interests?.length > 0 && (
            <div>
              <h4 className="flex items-center gap-2 font-subtitle font-semibold text-[var(--color-accent-5)] mb-2">
                <MdOutlineInterests /> Interests
              </h4>
              <div className="flex flex-wrap gap-2">
                {aboutMe.interests.map((interest: string, i: number) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm rounded-full bg-gradient-to-r from-[var(--color-accent-1)]/30 to-[var(--color-accent-5)]/30 text-[var(--color-text-dark)] hover:scale-105 transition-transform"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
