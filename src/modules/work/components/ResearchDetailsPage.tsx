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
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const convertYoutubeUrlToEmbed = (url: string) => {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|watch\?.+&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const videoId = match && match[2].length === 11 ? match[2] : null;
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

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
        style={{ backgroundColor: "var(--color-bg)" }}
      >
        <h1
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl font-extrabold tracking-wide text-center px-6 font-heading
    bg-gradient-to-r from-[var(--color-accent-1)] via-[var(--color-accent-3)] to-[var(--color-accent-5)]
    bg-clip-text text-transparent
  "
        >
          {thesis.title}
        </h1>
        {thesis.subtitle && (
          <p className="mt-4 text-xl text-[var(--color-text-soft)] max-w-3xl text-center px-4 font-subtitle">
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
              className="w-6 h-6 text-[var(--color-text-soft)] flex-shrink-0"
            />
          )}
          {thesis.github && (
            <a
              href={thesis.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:text-[var(--color-accent-2)] transition-colors"
            >
              GitHub Repo
            </a>
          )}
          {thesis.thesisDocumentUrl && (
            <a
              href={thesis.thesisDocumentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:text-[var(--color-accent-2)] transition-colors"
            >
              Thesis Document
            </a>
          )}
        </section>

        {/* Presentation Video */}
        {thesis.presentationVideoUrl && (
          <section className="mt-6">
            <h3 className=" text-2xl text-[var(--color-accent-2)] font-semibold mb-2 flex items-center border-b-2 border-[var(--color-accent-2)] pb-2">
              <FontAwesomeIcon
                icon={faImage}
                className="w-6 h-6 mr-2 text-[var(--color-accent-2)]"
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

        {/* PDF */}
        {thesis.pdfUrl && (
          <section className="mt-6">
            <h3 className=" text-2xl text-[var(--color-accent-2)] font-semibold mb-2 flex items-center border-b-2 border-[var(--color-accent-2)] pb-2">
              <FontAwesomeIcon
                icon={faBookOpen}
                className="w-6 h-6 mr-2 text-[var(--color-accent-2)]"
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
        <section className="border-b-2 border-[var(--color-text-soft)] pb-4 space-y-2 p-4 bg-glass">
          <h2 className="text-3xl font-bold font-heading">{thesis.title}</h2>
          <p className="text-lg font-medium text-[var(--color-text-soft)] font-body">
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
        <section className="border-b-2 border-[var(--color-text-soft)] pb-6 p-4 bg-glass">
          <h3 className=" text-2xl text-[var(--color-accent-2)] font-semibold mb-2 flex items-center border-b-2 border-[var(--color-accent-2)] pb-2 text-[var(--color-accent-2)]">
            <FontAwesomeIcon
              icon={faCogs}
              className="w-6 h-6 mr-2 text-[var(--color-accent-2)]"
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
                className="px-3 py-1 rounded-full text-white font-semibold cursor-default bg-gradient-to-r from-[var(--color-accent-1)] via-[var(--color-accent-3)] to-[var(--color-accent-5)] shadow-sm hover:scale-105 transform transition"
              >
                {kw}
              </span>
            ))}
          </div>
        </section>

        {/* Advisors */}
        {thesis.advisors.length > 0 && (
          <section className="p-4 bg-glass rounded-lg shadow-md">
            <h3 className=" text-2xl text-[var(--color-accent-2)]  font-semibold mb-4 flex items-center border-b-2 border-[var(--color-accent-2)] pb-2">
              <FontAwesomeIcon
                icon={faUserGraduate}
                className="w-6 h-6 mr-2 text-[var(--color-accent-2)]"
              />
              Advisors
            </h3>
            <ul className="space-y-3 text-[var(--color-text-soft)]">
              {thesis.advisors.map((adv, idx) => (
                <li
                  key={idx}
                  className=" border-[var(--color-text-soft)] rounded p-3 bg-[var(--color-bg-light)] dark:bg-[var(--color-bg-light)]"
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
        {thesis.contributors?.length > 0 && (
          <section className="p-4 bg-glass rounded-lg shadow-md">
            <h3 className=" text-2xl text-[var(--color-accent-2)] font-semibold mb-4 flex items-center border-b-2 border-[var(--color-accent-2)] pb-2">
              <FontAwesomeIcon
                icon={faUsers}
                className="w-6 h-6 mr-2 text-[var(--color-accent-2)]"
              />
              Contributors
            </h3>
            <ul className="space-y-4 text-[var(--color-text-soft)]">
              {thesis.contributors.map((contrib, idx) => (
                <li
                  key={idx}
                  className=" border-[var(--color-text-soft)] rounded p-4 bg-[var(--color-bg-light)] dark:bg-[var(--color-bg-light)]"
                >
                  <p className="font-semibold">{contrib.description}</p>
                  {contrib.technologiesUsed?.length > 0 && (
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

        {/* Abstract, Methodology, Results, Conclusion, Challenges, Lessons, Skills */}
        {[
          {
            title: "Abstract",
            content: thesis.abstract,
            icon: faClipboardList,
          },
          {
            title: "Methodology",
            content: thesis.methodology,
            icon: faClipboardList,
          },
          {
            title: "Results Summary",
            content: thesis.resultsSummary,
            icon: faCheckCircle,
          },
          { title: "Conclusion", content: thesis.conclusion, icon: faBookOpen },
        ].map((section, idx) => (
          <section key={idx} className="p-4 bg-glass rounded-lg shadow-md">
            <h3 className=" text-2xl text-[var(--color-accent-2)] font-semibold mb-2 flex items-center border-b-2 border-[var(--color-accent-2)] pb-2">
              <FontAwesomeIcon
                icon={section.icon}
                className="w-6 h-6 mr-2 text-[var(--color-accent-2)]"
              />
              {section.title}
            </h3>
            <p className="text-[var(--color-text-soft)] leading-relaxed">
              {section.content}
            </p>
          </section>
        ))}

        {/* Challenges, Lessons, Skills */}
        {[
          {
            title: "Challenges Faced",
            content: thesis.challengesFaced,
            icon: faExclamationTriangle,
          },
          {
            title: "Lessons Learned",
            content: thesis.lessonsLearned,
            icon: faLightbulb,
          },
          {
            title: "Skills Gained",
            content: thesis.skillsGained,
            icon: faStar,
          },
        ].map((section, idx) => (
          <section key={idx} className="p-4 bg-glass rounded-lg shadow-md">
            <h3 className=" text-2xl text-[var(--color-accent-2)] font-semibold mb-4 flex items-center border-b-2 border-[var(--color-accent-2)] pb-2">
              <FontAwesomeIcon
                icon={section.icon}
                className="w-6 h-6 mr-2 text-[var(--color-accent-2)]"
              />
              {section.title}
            </h3>
            {section.content?.length > 0 ? (
              <ul className="list-disc list-inside text-[var(--color-text-soft)] space-y-2">
                {section.content.map((item, idx2) => (
                  <li key={idx2}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-[var(--color-text-soft)] italic">
                No {section.title.toLowerCase()} listed.
              </p>
            )}
          </section>
        ))}

        {/* Images */}
        {thesis.images?.length > 0 && (
          <section className="p-4 bg-glass rounded-lg shadow-md">
            <h3 className=" text-2xl text-[var(--color-accent-2)] font-semibold mb-6 flex items-center pb-2">
              <FontAwesomeIcon
                icon={faImage}
                className="w-6 h-6 mr-2 text-[var(--color-text-soft)]"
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

      {/* Modal Image */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm animate-fadeIn"
          onClick={() => setModalImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-w-4xl w-full p-4">
            <img
              src={modalImage}
              alt="Preview"
              className="w-full h-auto rounded-xl shadow-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setModalImage(null)}
              aria-label="Close image preview"
              className="absolute top-2 right-2 text-white text-3xl p-2 rounded-full bg-black bg-opacity-50 hover:bg-opacity-75 transition"
            >
              &times;
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-fadeIn { animation: fadeIn 0.2s ease forwards; }

        /* Aspect ratio helper if not using Tailwind's aspect-ratio plugin */
        .aspect-w-16 { position: relative; width: 100%; padding-bottom: 56.25%; }
        .aspect-w-16 iframe { position: absolute; width: 100%; height: 100%; top: 0; left: 0; border: 0; border-radius: 0.5rem; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
      `}</style>
    </>
  );
};

export default ThesisDetailsComponent;
