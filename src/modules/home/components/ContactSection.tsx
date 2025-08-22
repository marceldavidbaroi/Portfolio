import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";

const ContactSection: React.FC = () => {
  const phone = "+8801795774216";
  const email = "marceldavidbaroi@gmail.com";
  const linkedin = "https://www.linkedin.com/in/marcel-david-baroi-33861322a/";
  const github = "https://github.com/marceldavidbaroi";

  const [copied, setCopied] = useState<string>("");

  const contactItems = [
    { label: phone, icon: faPhone, action: () => copyToClipboard(phone) },
    { label: email, icon: faEnvelope, action: () => copyToClipboard(email) },
    { label: "LinkedIn", icon: faLinkedin, href: linkedin },
    { label: "GitHub", icon: faGithub, href: github },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <footer className="bg-[var(--color-bg-light)] py-12 px-4 md:px-16 text-[var(--color-text-dark)] flex flex-col items-center">
      <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
        Get in Touch
      </h2>

      {/* Contact Items */}
      <div className="flex flex-wrap justify-center gap-6 mb-6">
        {contactItems.map((item, i) => (
          <div
            key={i}
            className="relative flex items-center gap-3 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--color-accent-1)]/20 to-[var(--color-accent-5)]/20 cursor-pointer hover:scale-105 transition-transform"
            onClick={() => item.action?.()}
          >
            <FontAwesomeIcon icon={item.icon} />
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:text-[var(--color-accent-1)] transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <span className="font-medium">{item.label}</span>
            )}

            {/* Tooltip */}
            {copied === item.label && (
              <span className="absolute -top-8 bg-[var(--color-accent-1)] text-white px-2 py-1 text-xs rounded opacity-90 whitespace-nowrap">
                Copied!
              </span>
            )}
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-[var(--color-text-soft)] text-center">
        © {new Date().getFullYear()} Marcel David Baroi. All rights reserved.
      </p>
    </footer>
  );
};

export default ContactSection;
