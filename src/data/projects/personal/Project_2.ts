import type { PersonalProject } from "../../../types/PersonalProjectDetails";

const project: PersonalProject = {
  id: "p-002",
  title: "UNIFLOW – Modern Interactive Class Management",
  type: "personal",
  shortDescription:
    "A real-time platform for university students and educators to manage interactive classes, groups, and tasks seamlessly.",
  longDescription:
    "UNIFLOW is a collaborative learning platform built with Quasar Framework and Firebase, designed to facilitate interactive class management, group collaboration, task tracking, and note-taking in real time. It supports role-based access for students, teachers, and admins, enabling efficient and intuitive learning experiences.",
  stack: [
    "Vue.js",
    "Quasar Framework",
    "Firebase Firestore",
    "Firebase Authentication",
    "Pinia (State Management)",
  ],
  problemSolved:
    "Traditional classroom management tools lack real-time collaboration and integrated task and note management, which hinders efficient interactive learning among students and educators.",
  reasonToBuild:
    "To create a seamless and real-time environment that enhances collaboration and productivity in university classes, supporting roles for students, teachers, and admins with secure access and task management.",
  features: [
    {
      name: "Authentication & Authorization",
      description:
        "Secure login using Firebase Authentication supporting email/password and Google sign-in, with role-based access for Students, Teachers, and Admins.",
    },
    {
      name: "Interactive Class Management",
      description:
        "Create, join, and manage class sessions with support for group-based sessions to foster collaboration.",
    },
    {
      name: "Group Collaboration",
      description:
        "Create and join study groups featuring group chat and shared resources for collaborative learning.",
    },
    {
      name: "Task & To-Do Management",
      description:
        "Create, assign, and submit tasks with tracking of to-dos and deadlines. Supports attachments and an online code editor for submissions.",
    },
    {
      name: "Smart Notes",
      description:
        "Take, organize, and share notes in real time during sessions to support learning and revision.",
    },
    {
      name: "Admin Panel",
      description:
        "Manage users, sessions, groups, activities, and system logs. Change user roles easily.",
    },
  ],
  skillsGained: [
    "Real-time data syncing with Firebase Firestore",
    "Role-based authentication and authorization",
    "Building responsive UI with Quasar and Vue.js",
    "State management with Pinia",
    "Implementing scalable and secure backend rules",
  ],
  lacking:
    "Push notifications, video conferencing, calendar integration, and code playback features are yet to be implemented.",
  futurePlan:
    "Add push notifications, video conferencing, calendar integration, code playback and review features, API integrations, and accessibility improvements.",
  github: "https://github.com/marceldavidbaroi/UniFlow-",
  liveLinks: [],
  images: [],
  associatedWithCompany: false,
  companyName: null,
  challengesFaced: [
    "Ensuring real-time synchronization across multiple user roles and devices",
    "Designing intuitive UI to support diverse user roles and features",
    "Securing data with Firebase Security Rules while allowing flexible collaboration",
  ],
  lessonsLearned: [
    "Effective use of Firebase Firestore for scalable real-time applications",
    "Importance of role-based access control in collaborative platforms",
    "Managing complex state using Pinia in a large Vue.js application",
  ],
  year: "2025",
  role: "Full-stack Developer",
  createdAt: "2025-08-12T20:00:00.000Z",
  updatedAt: "2025-08-12T20:00:00.000Z",
};

export default project;
