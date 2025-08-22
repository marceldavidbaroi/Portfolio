import React from "react";
import { useParams } from "react-router-dom";
import { allProjects } from "../../../data/projects/Index";
import PersonalProjectDetails from "../components/PersonalProjectDetails";
import CompanyProjectDetails from "../components/CompanyProjectDetails";
import ResearchDetailsPage from "../components/ResearchDetailsPage";
import ProjectNotFound from "../components/ProjectNotFound";
import type { PersonalProject } from "../../../types/PersonalProjectDetails";
import type { CompanyProject } from "../../../types/CompanyProjectDetails";
import type { ThesisDetails } from "../../../types/ResearchDetails";
import PageTransition from "../../common/components/PageTransition";

const WorkDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = Object.values(allProjects).find((p) => p.id === id);

  if (!project) {
    return <ProjectNotFound id={id || "unknown"} />;
  }

  // Use project?.type check
  if (project?.type === "company") {
    return (
      <>
        <PageTransition>
          <CompanyProjectDetails project={project as CompanyProject} />
        </PageTransition>
      </>
    );
  } else if (project?.type === "personal") {
    return (
      <>
        <PageTransition>
          <PersonalProjectDetails project={project as PersonalProject} />
        </PageTransition>
      </>
    );
  } else if (project?.type === "research") {
    return (
      <>
        <PageTransition>
          <ResearchDetailsPage thesis={project as ThesisDetails} />
        </PageTransition>
      </>
    );
  }
};

export default WorkDetail;
