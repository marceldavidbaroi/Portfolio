import type { CompanyProject } from "../../../types/CompanyProjectDetails";
const project: CompanyProject = {
  id: "cp-004",
  title: "Klock-In – Employee Time Tracker",
  type: "company",
  shortDescription:
    "A mobile-first employee time tracking app with activity reports and role-based admin controls, built with Quasar Framework and Firebase.",
  longDescription:
    "Klock-In is a mobile-first employee time tracking application developed using the Quasar Framework and Firebase. It allows employees and managers to preview working hours and time logs, visualize activity reports through bar chart UIs, and manage users via an admin control panel with role-based access. The app focuses exclusively on mobile responsiveness to provide smooth on-the-go access.",
  stack: [
    "Vue.js",
    "Quasar Framework",
    "JavaScript",
    "TypeScript",
    "Firebase",
    "Chart.js",
  ],
  companyName: "Your Company Name",
  associatedWithCompany: true,
  teamSize: 4,
  role: "Frontend Developer",
  responsibilities: [
    "Implemented mobile-first UI for working hour previews and detailed time logs",
    "Created interactive bar chart visualizations for activity reports",
    "Developed user-admin control panel with role-based access management using Firebase",
    "Integrated frontend with Firebase backend for real-time data sync and auth",
  ],
  contributions: [
    {
      responsibility: "Developed working hour previews and time logs",
      description:
        "Built comprehensive mobile-friendly views to display employee working hours and detailed time logs with filters and pagination.",
      technologiesUsed: ["Vue.js", "Quasar Framework", "TypeScript"],
    },
    {
      responsibility: "Created bar chart UIs for activity reports",
      description:
        "Integrated Chart.js to build responsive bar chart components visualizing user activity and productivity metrics on mobile screens.",
      technologiesUsed: ["Vue.js", "Chart.js", "Quasar Framework"],
    },
    {
      responsibility:
        "Built user-admin control panel with role-based access using Firebase",
      description:
        "Implemented admin panel for managing users, assigning roles, and enforcing permissions using Firebase Authentication and Firestore security rules.",
      technologiesUsed: ["Vue.js", "Quasar Framework", "Firebase"],
    },
  ],
  challengesFaced: [
    "Designing intuitive UI for complex data within mobile screen constraints",
    "Implementing secure role-based access control with Firebase",
    "Ensuring smooth real-time synchronization with Firebase backend",
  ],
  lessonsLearned: [
    "Effective mobile-first design principles",
    "Advanced Firebase Authentication and Firestore security rules",
    "Optimizing performance for mobile data-heavy apps",
  ],
  skillsGained: [
    "Mobile-responsive UI development",
    "Firebase backend integration",
    "Real-time data synchronization and auth",
  ],
  lacking: "In-depth backend logic for complex user roles and permissions",
  futurePlan: "",
  year: "2024",
  images: [],
  createdAt: undefined,
  updatedAt: undefined,
};

export default project;
