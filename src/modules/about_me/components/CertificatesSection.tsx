import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCertificate } from "@fortawesome/free-solid-svg-icons";
import type { AboutMe } from "../../../types/AboutMe";

const RoleIcon = () => <FontAwesomeIcon icon={faCertificate} />;

interface CertificatesSectionProps {
  aboutMe: AboutMe;
}

const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  aboutMe,
}) => {
  return (
    <section className="mt-8">
      <h2 className="text-3xl font-bold flex items-center gap-3 text-[var(--color-accent-3)] border-b-2 pb-2 mb-6">
        <RoleIcon />
        Certificates
      </h2>

      {/* Scrollable container */}
      <div className="scrollbar-hide overflow-x-auto pb-2">
        <div className="flex gap-6 min-w-max">
          {aboutMe.certificates.map((cert, i) => (
            <div
              key={cert.courseName}
              className="w-72 flex-shrink-0 rounded-xl p-5 shadow-sm hover:shadow-lg transform transition duration-300 hover:scale-[1.03] "
              style={{
                backgroundColor:
                  i % 2 === 0 ? "var(--color-bg-light)" : "var(--color-bg)",
              }}
            >
              <a
                href={cert.certificateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-accent-2)] font-semibold text-lg hover:underline line-clamp-2"
              >
                {cert.courseName}
              </a>

              <p className="mt-1 italic text-sm text-[var(--color-text-soft)]">
                Issued by {cert.issuedBy} — {cert.year}
              </p>

              <p className="mt-3 font-semibold text-[var(--color-text-dark)] mb-2">
                Skills Gained:
              </p>
              <div className="flex flex-wrap gap-2">
                {cert.skillsGained.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 text-xs rounded-full bg-[var(--color-accent-1)] text-[var(--color-bg)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
