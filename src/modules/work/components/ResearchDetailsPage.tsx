import React, { useState, useEffect } from "react";
import type { ThesisDetails } from "../../../types/ResearchDetails";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLink,
  faCogs,
  faUserGraduate,
  faUsers,
  faClipboardList,
  faExclamationTriangle,
  faStar,
  faImage,
  faCheckCircle,
  faBookOpen,
  faLightbulb,
} from "@fortawesome/free-solid-svg-icons";

const ThesisDetailsComponent: React.FC<{ thesis: ThesisDetails }> = ({
  thesis,
}) => {
  const [modalImage, setModalImage] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Helper function to convert a YouTube link to embeddable URL
  function convertYoutubeUrlToEmbed(url: string): string {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|watch\?.+&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const videoId = match && match[2].length === 11 ? match[2] : null;
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url; // fallback to original if no match
  }

  return (
    <>
      {/* Top Banner */}
      <div
        className={`fixed top-0 left-0 w-full h-screen z-40 flex flex-col justify-center items-center transition-all duration-700 ease-in-out overflow-y-auto
          ${
            scrolled
              ? "opacity-0 scale-95 -translate-y-10 pointer-events-none"
              : "opacity-100 scale-100"
          }
        `}
        style={{
          backgroundColor: "var(--color-bg)",
          color: "var(--color-text-dark)",
        }}
      >
        <h1 className="text-5xl sm:text-5xl md:text-8xl lg:text-9xl xl:text-9xl font-extrabold tracking-wide text-center px-6">
          {thesis.title}
        </h1>
        {thesis.subtitle && (
          <p className="mt-4 text-xl text-[var(--color-text-soft)] max-w-3xl text-center px-4">
            {thesis.subtitle}
          </p>
        )}
      </div>

      {/* Main Content */}
      <div
        className="max-w-5xl mx-auto px-6 pb-16 pt-[100vh] space-y-12"
        style={{
          color: "var(--color-text-dark)",
          backgroundColor: "var(--color-bg)",
        }}
      >
        {/* Links */}
        <section className="flex flex-wrap items-center gap-6 text-[var(--color-text-soft)] font-semibold">
          {(thesis.github ||
            thesis.thesisDocumentUrl ||
            thesis.presentationVideoUrl ||
            thesis.pdfUrl) && (
            <FontAwesomeIcon
              icon={faLink}
              className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
            />
          )}
          {thesis.github && (
            <a
              href={thesis.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:text-[var(--color-accent-2)] dark:hover:text-[var(--color-accent-1)] transition-colors"
            >
              GitHub Repo
            </a>
          )}
          {thesis.thesisDocumentUrl && (
            <a
              href={thesis.thesisDocumentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:text-[var(--color-accent-2)] dark:hover:text-[var(--color-accent-1)] transition-colors"
            >
              Thesis Document
            </a>
          )}
        </section>

        {/* Presentation Video Preview */}
        {thesis.presentationVideoUrl && (
          <section className="mt-6">
            <h3 className="text-2xl font-semibold mb-2 flex items-center border-b border-[var(--color-text-soft)] pb-2">
              <FontAwesomeIcon
                icon={faImage}
                className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
              />
              Presentation Video
            </h3>
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                src={convertYoutubeUrlToEmbed(thesis.presentationVideoUrl)}
                title="Presentation Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full rounded-lg shadow-md"
              />
            </div>
          </section>
        )}

        {/* PDF Preview and Download */}
        {thesis.pdfUrl && (
          <section className="mt-6">
            <h3 className="text-2xl font-semibold mb-2 flex items-center border-b border-[var(--color-text-soft)] pb-2">
              <FontAwesomeIcon
                icon={faBookOpen}
                className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
              />
              PDF Preview & Download
            </h3>
            <div className="border rounded-lg shadow-md overflow-hidden">
              <iframe
                src={thesis.pdfUrl}
                title="PDF Preview"
                className="w-full h-96"
              />
            </div>
            <a
              href={thesis.pdfUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-4 py-2 bg-[var(--color-accent-2)] text-white rounded hover:bg-[var(--color-accent-1)] transition-colors"
            >
              Download PDF
            </a>
          </section>
        )}

        {/* Basic Info */}
        <section className="border-b border-[var(--color-text-soft)] pb-4 space-y-2">
          <h2 className="text-3xl font-bold">{thesis.title}</h2>
          <p className="text-lg font-medium text-[var(--color-text-soft)]">
            {thesis.shortDescription}
          </p>
          <div className="flex flex-wrap gap-2 text-[var(--color-text-soft)] font-semibold">
            <span>Type: {thesis.type}</span>
            <span>Year: {thesis.year}</span>
            <span>Degree: {thesis.degree}</span>
            <span>Institution: {thesis.institution}</span>
            <span>Department: {thesis.department}</span>
            {thesis.associatedWithCompany && <span>Company Associated</span>}
          </div>
        </section>

        {/* Research Area & Keywords */}
        <section className="border-b border-[var(--color-text-soft)] pb-6">
          <h3 className="text-2xl font-semibold mb-2 flex items-center border-b border-[var(--color-text-soft)] pb-2">
            <FontAwesomeIcon
              icon={faCogs}
              className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
            />
            Research Area & Keywords
          </h3>
          <p className="mb-2 text-[var(--color-text-soft)]">
            {thesis.researchArea}
          </p>
          <div className="flex flex-wrap gap-2">
            {thesis.keywords.map((kw, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-gray-200 dark:bg-zinc-800 text-[var(--color-text-dark)] dark:text-[var(--color-accent-1)] font-semibold cursor-default"
              >
                {kw}
              </span>
            ))}
          </div>
        </section>

        {/* Advisors */}
        {thesis.advisors.length > 0 && (
          <section>
            <h3 className="text-2xl font-semibold mb-4 flex items-center border-b border-[var(--color-text-soft)] pb-2">
              <FontAwesomeIcon
                icon={faUserGraduate}
                className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
              />
              Advisors
            </h3>
            <ul className="space-y-3 text-[var(--color-text-soft)]">
              {thesis.advisors.map((adv, idx) => (
                <li
                  key={idx}
                  className="border border-[var(--color-text-soft)] rounded p-3"
                >
                  <p>
                    <strong>{adv.name}</strong> ({adv.role})
                  </p>
                  {adv.affiliation && <p>Affiliation: {adv.affiliation}</p>}
                  {adv.contact && <p>Contact: {adv.contact}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Contributors */}
        {thesis.contributors && thesis.contributors.length > 0 && (
          <section>
            <h3 className="text-2xl font-semibold mb-4 flex items-center border-b border-[var(--color-text-soft)] pb-2">
              <FontAwesomeIcon
                icon={faUsers}
                className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
              />
              Contributors
            </h3>
            <ul className="space-y-4 text-[var(--color-text-soft)]">
              {thesis.contributors.map((contrib, idx) => (
                <li
                  key={idx}
                  className="border border-[var(--color-text-soft)] rounded p-4"
                >
                  <p className="font-semibold">{contrib.description}</p>
                  {contrib.technologiesUsed &&
                    contrib.technologiesUsed.length > 0 && (
                      <p>
                        <strong>Technologies Used:</strong>{" "}
                        {contrib.technologiesUsed.join(", ")}
                      </p>
                    )}
                  {contrib.significance && (
                    <p>
                      <strong>Significance:</strong> {contrib.significance}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Abstract */}
        <section>
          <h3 className="text-2xl font-semibold mb-2 flex items-center border-b border-[var(--color-text-soft)] pb-2">
            <FontAwesomeIcon
              icon={faClipboardList}
              className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
            />
            Abstract
          </h3>
          <p className="text-[var(--color-text-soft)] leading-relaxed">
            {thesis.abstract}
          </p>
        </section>

        {/* Methodology */}
        <section>
          <h3 className="text-2xl font-semibold mb-2 flex items-center border-b border-[var(--color-text-soft)] pb-2">
            <FontAwesomeIcon
              icon={faClipboardList}
              className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
            />
            Methodology
          </h3>
          <p className="text-[var(--color-text-soft)] leading-relaxed">
            {thesis.methodology}
          </p>
        </section>

        {/* Results Summary */}
        <section>
          <h3 className="text-2xl font-semibold mb-2 flex items-center border-b border-[var(--color-text-soft)] pb-2">
            <FontAwesomeIcon
              icon={faCheckCircle}
              className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
            />
            Results Summary
          </h3>
          <p className="text-[var(--color-text-soft)] leading-relaxed">
            {thesis.resultsSummary}
          </p>
        </section>

        {/* Conclusion */}
        <section>
          <h3 className="text-2xl font-semibold mb-2 flex items-center border-b border-[var(--color-text-soft)] pb-2">
            <FontAwesomeIcon
              icon={faBookOpen}
              className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
            />
            Conclusion
          </h3>
          <p className="text-[var(--color-text-soft)] leading-relaxed">
            {thesis.conclusion}
          </p>
        </section>

        {/* Challenges Faced */}
        <section>
          <h3 className="text-2xl font-semibold mb-4 flex items-center border-b border-[var(--color-text-soft)] pb-2">
            <FontAwesomeIcon
              icon={faExclamationTriangle}
              className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
            />
            Challenges Faced
          </h3>
          {thesis.challengesFaced.length > 0 ? (
            <ul className="list-disc list-inside text-[var(--color-text-soft)] space-y-2">
              {thesis.challengesFaced.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))}
            </ul>
          ) : (
            <p className="text-[var(--color-text-soft)] italic">
              No challenges listed.
            </p>
          )}
        </section>

        {/* Lessons Learned */}
        <section>
          <h3 className="text-2xl font-semibold mb-4 flex items-center border-b border-[var(--color-text-soft)] pb-2">
            <FontAwesomeIcon
              icon={faLightbulb}
              className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
            />
            Lessons Learned
          </h3>
          {thesis.lessonsLearned.length > 0 ? (
            <ul className="list-disc list-inside text-[var(--color-text-soft)] space-y-2">
              {thesis.lessonsLearned.map((l, idx) => (
                <li key={idx}>{l}</li>
              ))}
            </ul>
          ) : (
            <p className="text-[var(--color-text-soft)] italic">
              No lessons listed.
            </p>
          )}
        </section>

        {/* Skills Gained */}
        <section>
          <h3 className="text-2xl font-semibold mb-4 flex items-center border-b border-[var(--color-text-soft)] pb-2">
            <FontAwesomeIcon
              icon={faStar}
              className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
            />
            Skills Gained
          </h3>
          {thesis.skillsGained.length > 0 ? (
            <ul className="list-disc list-inside text-[var(--color-text-soft)] space-y-2">
              {thesis.skillsGained.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          ) : (
            <p className="text-[var(--color-text-soft)] italic">
              No skills listed.
            </p>
          )}
        </section>

        {/* Images */}
        {thesis.images && thesis.images.length > 0 && (
          <section>
            <h3 className="text-2xl font-semibold mb-6 flex items-center pb-2">
              <FontAwesomeIcon
                icon={faImage}
                className="w-6 h-6 mr-2 text-[var(--color-text-soft)] flex-shrink-0"
              />
              Images
            </h3>
            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex gap-4 py-2">
                {thesis.images.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`Thesis image ${idx + 1}`}
                    className="object-cover w-64 h-40 flex-shrink-0 rounded-lg shadow-md transform transition-transform hover:scale-105 cursor-pointer"
                    onClick={() => setModalImage(src)}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Modal Image Preview */}
      {modalImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex justify-center items-center z-50 animate-fadeIn"
          onClick={() => setModalImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <img
            src={modalImage}
            alt="Preview"
            className="max-w-full max-h-full rounded-lg shadow-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute top-5 right-5 text-white text-4xl font-bold hover:text-red-500 transition-colors"
            onClick={() => setModalImage(null)}
            aria-label="Close image preview"
          >
            &times;
          </button>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease forwards;
        }
        /* Aspect ratio helper if not using Tailwind's aspect-ratio plugin */
        .aspect-w-16 {
          position: relative;
          width: 100%;
          padding-bottom: 56.25%; /* 16:9 */
        }
        .aspect-w-16 iframe {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          border: 0;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
      `}</style>
    </>
  );
};

export default ThesisDetailsComponent;
