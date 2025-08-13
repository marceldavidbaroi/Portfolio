// src/modules/work/router.tsx
import type { RouteObject } from "react-router-dom";
import Layout from "../../layout/Layout";
import ContactIndex from "./pages/ContactIndex";

const aboutMeRoutes: RouteObject[] = [
  {
    path: "contact",
    element: <Layout />,
    children: [
      { index: true, element: <ContactIndex /> }, // /work
    ],
  },
];

export default aboutMeRoutes;
