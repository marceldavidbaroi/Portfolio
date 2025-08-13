import type { CompanyProject } from "../../../types/CompanyProjectDetails";
const project: CompanyProject = {
  id: "cp-002",
  title: "SuperCards – Agile Project Management App",
  type: "company",
  shortDescription:
    "An agile project management app built with Quasar Framework, featuring improved dashboard navigation, UI enhancements, and backend-integrated account deletion.",
  longDescription:
    "SuperCards is an agile project management application developed using the Quasar Framework. It provides teams with a streamlined dashboard for managing projects, tasks, and navigation efficiently. I implemented the account deletion feature with backend integration, resolved UI issues to improve user experience, enhanced the dashboard interface, and leveraged Quasar's mini mode for better navigation.",
  stack: ["Vue.js", "Quasar Framework", "JavaScript", "Node.js", "REST API"],
  companyName: "Your Company Name",
  associatedWithCompany: true,
  teamSize: 10,
  role: "Frontend Developer",
  responsibilities: [
    "Developed frontend features for project management functionalities",
    "Integrated frontend with backend APIs",
    "Enhanced dashboard usability and navigation",
    "Resolved UI bugs to improve overall user experience",
  ],
  contributions: [
    {
      responsibility: "Developed account deletion feature",
      description:
        "Implemented frontend account deletion functionality and connected it to the backend API for secure user data removal.",
      technologiesUsed: ["Vue.js", "Quasar Framework", "REST API"],
    },
    {
      responsibility: "Fixed UI issues",
      description:
        "Resolved layout, alignment, and responsiveness problems to improve usability.",
      technologiesUsed: ["Vue.js", "CSS", "Quasar Components"],
    },
    {
      responsibility: "Enhanced dashboard interface",
      description:
        "Refined the dashboard layout and improved visual hierarchy for better workflow efficiency.",
      technologiesUsed: ["Vue.js", "Quasar Framework"],
    },
    {
      responsibility: "Implemented mini mode navigation",
      description:
        "Utilized Quasar's built-in mini mode to create a compact, user-friendly sidebar for easier navigation.",
      technologiesUsed: ["Quasar Framework"],
    },
  ],
  challengesFaced: [
    "Ensuring smooth integration between frontend and backend during account deletion",
    "Maintaining responsive design consistency across various devices",
    "Optimizing dashboard performance without sacrificing usability",
  ],
  lessonsLearned: [
    "Importance of clear API documentation for smooth integration",
    "How small UI adjustments can greatly impact user experience",
    "Efficient use of Quasar’s built-in features to save development time",
  ],
  skillsGained: [
    "Advanced Quasar Framework usage",
    "Frontend-to-backend integration",
    "UI/UX enhancement techniques",
  ],
  lacking: "",
  futurePlan: "",
  year: "2025",
  images: [],
  createdAt: undefined,
  updatedAt: undefined,
};

export default project;
