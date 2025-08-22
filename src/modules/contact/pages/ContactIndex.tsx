import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";
import { motion } from "framer-motion";
import PageTransition from "../../common/components/PageTransition";

const ContactPage: React.FC = () => {
  const phone = "+8801795774216";
  const email = "marceldavidbaroi@gmail.com";
  const linkedin = "https://www.linkedin.com/in/marcel-davidbaroi-33861322a/";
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
    <PageTransition>
      <div className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-text-dark)] flex items-center justify-center px-4 sm:px-8 overflow-hidden font-body">
        {/* Floating background icons */}
        <div className="absolute inset-0 pointer-events-none">
          {contactItems.map((item, idx) => (
            <motion.div
              key={idx}
              animate={{
                x: [0, 20, -20, 0],
                y: [0, -15, 15, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 10 + idx * 2,
                ease: "easeInOut",
              }}
              className="absolute text-[var(--color-accent-1)] opacity-20 text-6xl"
              style={{
                top: `${20 + idx * 15}%`,
                left: `${10 + idx * 20}%`,
              }}
            >
              <FontAwesomeIcon icon={item.icon} />
            </motion.div>
          ))}
        </div>

        {/* Main content */}
        <div className="relative z-10 flex flex-col items-start space-y-12 w-full max-w-xl">
          {/* Header */}
          <div className="relative w-full h-36 sm:h-44 md:h-56 overflow-hidden">
            <h1 className="font-heading font-bold text-[5rem] sm:text-[8rem] md:text-[10rem] leading-none bg-gradient-to-r from-[var(--color-accent-1)] via-[var(--color-accent-5)] to-[var(--color-accent-2)] bg-clip-text text-transparent">
              {typedText}
            </h1>
            <h2
              className={`font-subtitle text-2xl sm:text-3xl md:text-4xl font-semibold mt-2 transition-opacity duration-1000 ease-out ${
                showIcons ? "opacity-100" : "opacity-0"
              }`}
            >
              Contact Me
            </h2>
          </div>

          {/* Contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {contactItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: showIcons ? 1 : 0, y: showIcons ? 0 : 20 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="bg-glass p-6 flex flex-col items-center rounded-lg shadow-lg cursor-pointer hover:scale-105 transform transition-all"
                onClick={item.action}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-text-dark)] hover:text-[var(--color-accent-1)] transition-colors flex flex-col items-center gap-2"
                  >
                    <FontAwesomeIcon icon={item.icon} size="2x" />
                    <span className="text-sm">{item.label}</span>
                  </a>
                ) : (
                  <>
                    <FontAwesomeIcon icon={item.icon} size="2x" />
                    <span className="text-sm mt-2">{item.label}</span>
                    {copiedText === item.label && (
                      <span className="absolute -top-8 bg-[var(--color-accent-1)] text-white px-2 py-1 text-xs rounded animate-fade-in">
                        Copied!
                      </span>
                    )}
                  </>
                )}
              </motion.div>
            ))}
          </div>

          {/* Footer Text */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: showIcons ? 1 : 0, y: showIcons ? 0 : 10 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-[var(--color-text-soft)] text-lg max-w-md"
          >
            Feel free to reach out via any of the above platforms. I look
            forward to connecting with you!
          </motion.p>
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
    </PageTransition>
  );
};

export default ContactPage;
