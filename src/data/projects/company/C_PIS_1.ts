import type { CompanyProject } from "../../../types/CompanyProjectDetails";

const company_project: CompanyProject = {
  id: "cp-001",
  title: "Brac Social Platform",
  type: "company",
  shortDescription:
    "A social platform developed for BRAC with improved UI/UX, mobile responsiveness, and dynamic API integration.",
  longDescription:
    "The Brac Social Platform, developed using the Quasar Framework, aimed to provide a consistent, accessible, and user-friendly interface for BRAC's internal and external users. I contributed to improving UI components, ensuring responsive layouts for mobile devices, designing reusable components, fixing layout inconsistencies across multiple views, and integrating APIs to enable dynamic and real-time data flow.",
  stack: [
    "Quasar Framework",
    "Vue.js",
    "JavaScript",
    "CSS",
    "HTML",
    "REST API",
  ],
  companyName: "Proficient Information System (PIS)",
  associatedWithCompany: true,
  teamSize: 6,
  role: "Frontend Developer",
  responsibilities: [
    "Enhanced UI components for better visual consistency and improved user experience",
    "Implemented fully responsive layouts for mobile and tablet devices",
    "Designed reusable card components to standardize UI elements",
    "Fixed layout bugs and inconsistencies across multiple views",
    "Initialized core modules and integrated REST APIs for dynamic content loading",
  ],
  contributions: [
    {
      responsibility: "Improved UI components for consistency and better UX",
      description:
        "Refined existing UI elements to follow design guidelines and improve usability across the platform.",
      technologiesUsed: ["Quasar Framework", "Vue.js", "CSS"],
    },
    {
      responsibility: "Implemented responsive layouts for mobile compatibility",
      description:
        "Used Quasar's grid system and CSS media queries to ensure seamless mobile experience.",
      technologiesUsed: ["Quasar Framework", "CSS"],
    },
    {
      responsibility: "Designed reusable card components",
      description:
        "Created standardized card components to maintain design consistency and reduce code duplication.",
      technologiesUsed: ["Vue.js", "Quasar Framework"],
    },
    {
      responsibility: "Fixed layout bugs across multiple views",
      description:
        "Identified and resolved layout inconsistencies, ensuring correct alignment and spacing across pages.",
      technologiesUsed: ["Quasar Framework", "CSS"],
    },
    {
      responsibility:
        "Initialized modules and integrated APIs for dynamic data",
      description:
        "Developed initial frontend modules and connected them to backend endpoints for live data rendering.",
      technologiesUsed: ["Vue.js", "REST API", "JavaScript"],
    },
  ],
  challengesFaced: [
    "Ensuring consistent design across multiple views with different layout structures",
    "Debugging layout issues in older mobile devices",
    "Coordinating with backend team for smooth API integration",
  ],
  lessonsLearned: [
    "Improved understanding of responsive design techniques",
    "Better communication with backend developers for API requirements",
    "Enhanced skills in creating reusable and maintainable UI components",
  ],
  skillsGained: [
    "UI/UX enhancement",
    "Responsive web design",
    "Quasar Framework component development",
    "API integration",
    "Cross-browser and cross-device debugging",
  ],
  lacking: "",
  futurePlan: "",
  year: "2024",
  images: [],
  github: undefined,
  liveLinks: ["https://social-stg.brac.net/market"],
  createdAt: "2024-08-10T00:00:00Z",
  updatedAt: "2024-08-15T00:00:00Z",
};

export default company_project;
