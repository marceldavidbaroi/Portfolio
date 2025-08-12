import type { ThesisDetails } from "../../../types/ResearchDetails";

const research: ThesisDetails = {
  id: "r-001",
  title:
    "CNN-Based Bangla Handwritten Character Recognition: Exploring Ekush Dataset for Performance Enhancement",
  shortDescription:
    "This thesis explores the Ekush dataset to recognize Bengali handwritten characters, comparing the performance of three CNN models and thirteen machine learning models.",
  stack: [
    "CNN",
    "DenseNet",
    "LeNet",
    "SVM",
    "Random Forest",
    "KNN",
    "Logistic Regression",
  ],
  type: "research",
  associatedWithCompany: false,

  abstract:
    "The presented work explores the Ekush dataset for recognizing Bengali handwritten characters [14]. It involves exploring three CNN models and 13 ML models for comparative analysis [15] to improve the Bangla Handwritten Recognition (BHR) system [21]. The study aims to analyze the suitability of the Ekush dataset for training CNN models [29], implement CNN architectures for Bangla character recognition [30], and compare the performance with existing approaches [32]. The project is a contribution to the development of robust and efficient BHR systems for various applications like document image analysis and online education [33].",

  researchArea: "Machine Learning",
  keywords: [
    "CNN",
    "Bangla",
    "Handwritten Character Recognition",
    "Ekush Dataset",
    "Machine Learning",
  ],
  year: "2024",
  degree: "Final Year Defense",
  institution: "Daffodil International University",
  department: "Department of CSE",
  advisors: [
    {
      name: "Tasnim Tabassum",
      role: "Lecturer",
      affiliation: "Department of CSE, Daffodil International University",
    },
  ],
  contributors: [
    {
      description:
        "Analyzed the character section of the Ekush dataset [58], experimented with more than 16 different models [58], and concluded the best possible algorithm for the dataset [58].",
      technologiesUsed: ["CNN", "ML models"],
      significance:
        "Analyzed and experimented with multiple models to find the most accurate one for the dataset.",
    },
  ],
  methodology:
    "The methodology involved several steps: starting with an image dataset [65], preprocessing the images (resizing and filtering) [70, 71], building the model architecture [67], splitting the data for training and testing [76], and finally analyzing the results to predict performance and choose the best model [73, 74, 75].",
  resultsSummary:
    "Out of more than sixteen models explored, DenseNet was the most accurate [91, 92], achieving 97.93% accuracy for vowels and 95.99% for consonants [92]. The SVM model was the top performer among traditional machine learning models, with accuracies of 88.14% for vowels and 78.77% for consonants [93]. A consistent pattern was observed where all models performed better on vowels than on consonants, finding the consonant complexities more difficult [94].",
  conclusion:
    "The exploration of the Ekush dataset and training of over sixteen models revealed DenseNet as the superior performer for both vowel and consonant recognition [91, 92]. SVM was the top traditional machine learning model [93]. A key finding was the consistent difficulty models had with consonants compared to vowels, which invites more research and opens up possibilities [94, 95].",
  challengesFaced: [
    "Gathering sufficient data for a successful final study [22].",
    "Handling the subtle complexities of the consonant characters in the dataset [94].",
  ],
  lessonsLearned: [
    "Importance of extensive data preprocessing to improve model accuracy.",
    "CNN architectures can significantly outperform traditional ML models for image recognition tasks.",
    "Challenges in recognizing complex consonants highlight the need for specialized model tuning.",
  ],
  skillsGained: [
    "Deep understanding of convolutional neural networks and their architectures.",
    "Practical experience with DenseNet, LeNet, and other CNN models.",
    "Hands-on skills in data preprocessing and model evaluation techniques.",
  ],
  images: [],
  createdAt: undefined,
  updatedAt: undefined,
  github: undefined,
  thesisDocumentUrl:
    "https://internship.daffodilvarsity.edu.bd/?app=home&cmd=reportsViewPDFskin&project_number=26095",
  presentationVideoUrl: "https://www.youtube.com/watch?v=mK0WJVAMMqs",
  pdfUrl: "/doc/thesis.pdf",
};

export default research;
