import React, { useState, useEffect } from "react";
import aboutMe from "../../../data/About_me/Me";
import Banner from "../components/Banner";
import ContactSection from "../components/ContactSection";
import WorkExperienceSection from "../components/WorkExperienceSection";
import EducationSection from "../components/EducationSection";
import SkillsSection from "../components/SkillsSection";
import LanguagesSection from "../components/LanguagesSection";
import CertificatesSection from "../components/CertificatesSection";
import InterpersonalSkillsSection from "../components/InterpersonalSkillsSection";
import HobbiesAndInterestsSection from "../components/HobbiesAndInterestsSection";
import PublicationsSection from "../components/PublicationsSection";
import AwardsSction from "../components/AwardsSction";
import ExtracurricularsSection from "../components/ExtracurricularsSection";
import OpenSourceContributionsSection from "../components/OpenSourceContributionsSection";
import SpeakingEventsSection from "../components/SpeakingEventsSection";
import VolunteeringSection from "../components/VolunteeringSection";
import PageTransition from "../../common/components/PageTransition";

// import {
//   faBriefcase,
//   faGraduationCap,
//   faLaptopCode,
//   faBook,
//   faUserTie,
//   faHandsHelping,
//   faMedal,
//   faChalkboardTeacher,
//   faUsers,
// } from "@fortawesome/free-solid-svg-icons";

import {
  faLinkedinIn,
  faGithub,
  faLeanpub,
} from "@fortawesome/free-brands-svg-icons";

import FloatingIcons from "../components/FloatingIcons";

// Map for social icons in ContactSection
const iconMap = {
  linkedin: faLinkedinIn,
  github: faGithub,
  leetcode: faLeanpub,
};

export default function AboutMePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <PageTransition>
        {/* Top Banner (full screen, not overlapping) */}
        <div className="relative w-full h-screen z-10">
          <Banner aboutMe={aboutMe} scrolled={scrolled} />
        </div>

        {/* Main Content */}
        <main
          className="relative z-0 space-y-12"
          style={{
            color: "var(--color-text-dark)",
            backgroundColor: "var(--color-bg)",
          }}
        >
          {/* Contact Info */}
          <div className="relative flex justify-center p-6 overflow-hidden">
            <FloatingIcons />
            <div className="max-w-5xl w-full">
              <ContactSection aboutMe={aboutMe} iconMap={iconMap} />
            </div>
          </div>

          {/* Work Experience */}
          <div className="relative flex justify-center p-6 overflow-hidden">
            <FloatingIcons />
            <div className="max-w-5xl w-full">
              <WorkExperienceSection aboutMe={aboutMe} />
            </div>
          </div>

          {/* Education */}
          <div className="relative flex justify-center p-6 overflow-hidden">
            <FloatingIcons />
            <div className="max-w-5xl w-full">
              <EducationSection aboutMe={aboutMe} />
            </div>
          </div>

          {/* Skills, Languages, Certificates */}
          <div className="relative flex justify-center p-6 overflow-hidden">
            <FloatingIcons />
            <div className="max-w-5xl w-full space-y-12">
              <SkillsSection aboutMe={aboutMe} />
              <LanguagesSection aboutMe={aboutMe} />
              <CertificatesSection aboutMe={aboutMe} />
              <InterpersonalSkillsSection aboutMe={aboutMe} />
              <HobbiesAndInterestsSection aboutMe={aboutMe} />
            </div>
          </div>

          {/* Extracurriculars */}
          {aboutMe.extracurriculars?.length > 0 && (
            <div className="relative flex justify-center p-6 overflow-hidden">
              <FloatingIcons />
              <div className="max-w-5xl w-full">
                <ExtracurricularsSection aboutMe={aboutMe} />
              </div>
            </div>
          )}

          {/* Publications */}
          {aboutMe.publications?.length > 0 && (
            <div className="relative flex justify-center p-6 overflow-hidden">
              <FloatingIcons />
              <div className="max-w-5xl w-full">
                <PublicationsSection aboutMe={aboutMe} />
              </div>
            </div>
          )}

          {/* Volunteering */}
          {aboutMe.volunteering?.length > 0 && (
            <div className="relative flex justify-center p-6 overflow-hidden">
              <FloatingIcons />
              <div className="max-w-5xl w-full">
                <VolunteeringSection aboutMe={aboutMe} />
              </div>
            </div>
          )}

          {/* Awards */}
          {aboutMe.awards?.length > 0 && (
            <div className="relative flex justify-center p-6 overflow-hidden">
              <FloatingIcons />
              <div className="max-w-5xl w-full">
                <AwardsSction aboutMe={aboutMe} />
              </div>
            </div>
          )}

          {/* Speaking Events */}
          {aboutMe.speakingEvents?.length > 0 && (
            <div className="relative flex justify-center p-6 overflow-hidden">
              <FloatingIcons />
              <div className="max-w-5xl w-full">
                <SpeakingEventsSection aboutMe={aboutMe} />
              </div>
            </div>
          )}

          {/* Open Source Contributions */}
          {aboutMe.openSource?.length > 0 && (
            <div className="relative flex justify-center p-6 overflow-hidden">
              <FloatingIcons />
              <div className="max-w-5xl w-full">
                <OpenSourceContributionsSection aboutMe={aboutMe} />
              </div>
            </div>
          )}
        </main>
      </PageTransition>
    </>
  );
}
