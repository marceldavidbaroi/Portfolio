import type { PersonalProject } from "../../../types/PersonalProjectDetails";
const create = "/images/projects/p-003_wanderlust/create.png";
const details = "/images/projects/p-003_wanderlust/details.png";
const edit = "/images/projects/p-003_wanderlust/edit.png";
const full = "/images/projects/p-003_wanderlust/full.png";

const project: PersonalProject = {
  id: "p-003",
  title: "WanderLust: Airbnb Mini Clone Project",
  type: "personal",
  shortDescription:
    "A mini Airbnb clone built with Node.js and Express, enabling users to list, browse, and review properties with media management.",
  longDescription:
    "WanderLust is a full-featured Airbnb mini clone focusing on property listings and user management. Users can sign up, log in, and manage their property listings with images stored on Cloudinary. The platform also supports ratings and reviews to help users make informed booking decisions.",
  stack: [
    "Node.js",
    "Express.js",
    "MongoDB",
    "Passport.js / JWT",
    "Cloudinary",
    "Bootstrap",
    "EJS",
  ],
  problemSolved:
    "Provides an easy-to-use platform for listing and discovering rental properties with user authentication and image management, similar to Airbnb but on a smaller scale.",
  reasonToBuild:
    "To practice building a full-stack application with real-world features like authentication, image upload, and user-generated content management.",
  features: [
    {
      name: "User Authentication",
      description:
        "Signup, login, and logout functionalities allowing users to manage their accounts securely.",
    },
    {
      name: "Property Listings Management",
      description:
        "Create, update, and delete property listings with detailed information and images.",
    },
    {
      name: "Ratings and Reviews",
      description:
        "Users can leave ratings and reviews on properties they've stayed at to aid other users in decision-making.",
    },
    {
      name: "Image Management",
      description:
        "Cloudinary integration for efficient image uploading, storage, and optimization for listings.",
    },
  ],
  skillsGained: [
    "Building RESTful APIs with Express.js",
    "User authentication with Passport.js and JWT",
    "Database modeling with MongoDB",
    "Integrating third-party services like Cloudinary",
    "Rendering dynamic content with EJS templates",
  ],
  lacking:
    "Frontend interactivity and SPA features, advanced booking/payment integration, and scalability improvements.",
  futurePlan:
    "Implement booking system, payment gateway integration, improved UI with React or Vue, and advanced search filters.",
  github: "https://github.com/marceldavidbaroi/WanderLast?tab=readme-ov-file",
  liveLinks: [],
  images: [full, create, details, edit],
  associatedWithCompany: false,
  companyName: null,
  challengesFaced: [
    "Managing secure user sessions and authentication flows",
    "Integrating Cloudinary for smooth image upload and optimization",
    "Designing intuitive UI using Bootstrap and server-side rendering",
  ],
  lessonsLearned: [
    "Implementing full authentication lifecycle with JWT/Passport.js",
    "Working with NoSQL databases and schema design in MongoDB",
    "Handling image uploads and optimizations via third-party APIs",
  ],
  year: "2024",
  role: "Backend & Fullstack Developer",
  createdAt: "2024-11-01T10:00:00.000Z",
  updatedAt: "2025-08-12T20:00:00.000Z",
};

export default project;
