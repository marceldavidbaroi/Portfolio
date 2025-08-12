export interface ThesisAdvisor {
  name: string;
  role: string; // e.g., "Primary Advisor", "Co-Advisor"
  affiliation?: string;
  contact?: string;
}

export interface ThesisContribution {
  description: string;
  technologiesUsed?: string[];
  significance?: string; // e.g., "Implemented main algorithm", "Designed experiment"
}

export interface ThesisDetails {
  id: string;
  title: string;
  shortDescription: string;
  stack: string[];
  type: string; // e.g., "Masters Thesis", "PhD Dissertation"
  associatedWithCompany: boolean; // usually false for academic thesis

  subtitle?: string;
  abstract: string;
  researchArea: string; // e.g., "Machine Learning", "Data Science"
  keywords: string[];
  year: string;
  degree: string; // e.g., "MSc Computer Science", "PhD in Engineering"
  institution: string;
  department: string;
  advisors: ThesisAdvisor[];
  contributors?: ThesisContribution[];
  methodology: string;
  resultsSummary: string;
  conclusion: string;
  challengesFaced: string[];
  lessonsLearned: string[];
  skillsGained: string[];
  github?: string;
  thesisDocumentUrl?: string;
  presentationVideoUrl?: string;
  pdfUrl: string;
  images?: string[];
  createdAt?: string;
  updatedAt?: string;
}
