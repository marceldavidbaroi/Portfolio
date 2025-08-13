import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";

const ContactPage: React.FC = () => {
  const phone = "+8801795774216";
  const email = "marceldavidbaroi@gmail.com";
  const linkedin = "https://www.linkedin.com/in/marcel-david-baroi-33861322a/";
  const github = "https://github.com/marceldavidbaroi";

  const [typedText, setTypedText] = useState("");
  const [showIcons, setShowIcons] = useState(false);
  const [copiedText, setCopiedText] = useState("");

  const contactItems = [
    { label: phone, icon: faPhone, action: () => copyToClipboard(phone) },
    { label: email, icon: faEnvelope, action: () => copyToClipboard(email) },
    { label: "LinkedIn", icon: faLinkedin, href: linkedin },
    { label: "GitHub", icon: faGithub, href: github },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(""), 2000);
  };

  useEffect(() => {
    const fullText = "Hello";
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) {
        clearInterval(interval);
        setTimeout(() => setShowIcons(true), 500);
      }
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text-dark)] flex items-center justify-center px-4 sm:px-8">
      <div className="flex flex-col items-start space-y-12 w-full max-w-xl">
        {/* Header */}
        <div className="relative w-full h-36 sm:h-44 md:h-56 overflow-hidden">
          <h1 className="font-terminal font-bold text-[5rem] sm:text-[8rem] md:text-[10rem] leading-none">
            {typedText}
          </h1>
          <h2
            className={`font-terminal text-2xl sm:text-3xl md:text-4xl font-semibold mt-2 transition-opacity duration-1000 ease-out ${
              showIcons ? "opacity-100" : "opacity-0"
            }`}
          >
            Contact Me
          </h2>
        </div>

        {/* Icons row */}
        {/* Icons row */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {contactItems.map((item, index) => (
            <div
              key={index}
              className={`relative group flex flex-col items-center transform transition-all duration-700 ease-out
        ${showIcons ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" flex flex-col items-center gap-0 text-[var(--color-text-dark)] hover:text-[var(--color-accent-1)] transition-colors relative"
                >
                  <FontAwesomeIcon icon={item.icon} size="2x" />
                  <span className="absolute top-full mt-1 opacity-0 group-hover:opacity-100 text-sm bg-[var(--color-accent-1)] text-white px-2 py-1 rounded transition-opacity duration-300 text-center whitespace-nowrap">
                    {item.label}
                  </span>
                </a>
              ) : (
                <div
                  onClick={item.action}
                  className=" flex flex-col items-center gap-0 text-[var(--color-text-dark)] hover:text-[var(--color-accent-1)] transition-colors relative cursor-pointer"
                >
                  <FontAwesomeIcon icon={item.icon} size="2x" />
                  <span className="absolute top-full mt-1 opacity-0 group-hover:opacity-100 text-sm bg-[var(--color-accent-1)] text-white px-2 py-1 rounded transition-opacity duration-300 text-center whitespace-nowrap">
                    {item.label}
                  </span>
                  {copiedText === item.label && (
                    <span className="absolute -top-8 bg-[var(--color-accent-1)] text-white px-2 py-1 text-xs rounded animate-fade-in">
                      Copied!
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Text */}
        <p
          className={`text-[var(--color-text-soft)] text-lg max-w-md transition-opacity duration-1000 ease-out ${
            showIcons ? "opacity-100" : "opacity-0"
          }`}
        >
          Feel free to reach out via any of the above platforms. I look forward
          to connecting with you!
        </p>
      </div>

      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(-5px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fade-in 0.3s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default ContactPage;
