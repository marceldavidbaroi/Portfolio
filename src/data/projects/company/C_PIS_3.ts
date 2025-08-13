import type { CompanyProject } from "../../../types/CompanyProjectDetails";
const project: CompanyProject = {
  id: "cp-003",
  title: "PennyPerfect – Microfinance and Loan App",
  type: "company",
  shortDescription:
    "A microfinance and loan management app built with Quasar Framework, featuring real-time data interaction and fully responsive design.",
  longDescription:
    "PennyPerfect is a comprehensive microfinance and loan application developed using the Quasar Framework. The app includes core UI components for settings, loans, and transactions modules. It integrates REST APIs to provide real-time data updates and ensures seamless user experiences across all devices with full mobile and cross-platform responsiveness. I developed interfaces specifically for loan members with live updates to keep the data fresh and actionable.",
  stack: ["Vue.js", "Quasar Framework", "JavaScript", "TypeScript", "REST API"],
  companyName: "Your Company Name",
  associatedWithCompany: true,
  teamSize: 5,
  role: "Frontend Developer",
  responsibilities: [
    "Designed and implemented UI components for key modules including settings, loans, and transactions",
    "Integrated REST APIs for dynamic data interaction",
    "Developed loan member interfaces with live updates",
    "Ensured mobile-first and cross-platform responsiveness for consistent UX",
  ],
  contributions: [
    {
      responsibility:
        "Built core UI for settings, loans, and transaction modules",
      description:
        "Created modular and reusable UI components using Quasar to support key functionalities across the app.",
      technologiesUsed: ["Vue.js", "Quasar Framework", "TypeScript"],
    },
    {
      responsibility: "Integrated REST APIs for real-time data interaction",
      description:
        "Connected frontend with REST APIs to fetch and update data dynamically, ensuring current information is displayed.",
      technologiesUsed: ["REST API", "Axios", "Vue.js"],
    },
    {
      responsibility: "Developed loan member interfaces with live updates",
      description:
        "Implemented UI elements that fetch latest loan member data regularly, providing near real-time updates.",
      technologiesUsed: ["Vue.js", "Quasar Framework"],
    },
    {
      responsibility: "Ensured full mobile and cross-platform responsiveness",
      description:
        "Applied responsive design best practices and Quasar features to deliver smooth experience on mobile, tablet, and desktop.",
      technologiesUsed: ["CSS3", "Quasar Framework", "Vue.js"],
    },
  ],
  challengesFaced: [
    "Handling frequent API polling efficiently without impacting performance",
    "Maintaining consistent responsive design across a variety of devices and screen sizes",
    "Managing state efficiently for components with regular data refresh",
  ],
  lessonsLearned: [
    "Techniques for efficient API polling and data fetching",
    "Advanced responsive design techniques using Quasar Framework",
    "Optimizing frontend performance in data-intensive applications",
  ],
  skillsGained: [
    "Real-time frontend data handling with REST APIs",
    "Cross-platform responsive UI development",
    "API integration and state management",
  ],
  lacking: "",
  futurePlan: "",
  year: "2025",
  images: [],
  createdAt: undefined,
  updatedAt: undefined,
};

export default project;
