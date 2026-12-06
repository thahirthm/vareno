import type { ProcessStep } from "@/types";
import { images } from "./images";

export const approachIntro = {
  heading: "From Concept to Meaningful Development.",
  description:
    "A thoughtful, structured approach to identifying opportunities, developing innovative ideas and creating practical infrastructure solutions.",
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the environment, identify infrastructure opportunities and evaluate community requirements.",
    focus: ["Site & context study", "Opportunity mapping", "Community needs"],
    image: images.siteSurvey,
  },
  {
    number: "02",
    title: "Conceptualize",
    description:
      "Explore innovative ideas, suitable technologies and practical development possibilities.",
    focus: ["Idea exploration", "Technology review", "Feasibility thinking"],
    image: images.conceptShelterNight,
  },
  {
    number: "03",
    title: "Design",
    description:
      "Translate concepts into structured designs, architectural visualizations and functional infrastructure plans.",
    focus: ["Technical drawings", "3D visualization", "Functional planning"],
    image: images.designDrawings,
  },
  {
    number: "04",
    title: "Develop",
    description:
      "Refine project requirements, coordinate relevant resources and prepare practical implementation strategies.",
    focus: ["Requirement refinement", "Resource coordination", "Implementation strategy"],
    image: images.architecturalModel,
  },
  {
    number: "05",
    title: "Deliver",
    description:
      "Support coordinated project implementation with attention to quality, functionality and long-term value.",
    focus: ["Coordinated execution", "Quality attention", "Long-term value"],
    image: images.shelterInstallation,
  },
];

export const approachPrinciples = [
  {
    title: "Context first",
    description: "Every concept begins with the place and the people who use it.",
  },
  {
    title: "Practical innovation",
    description: "Technology is chosen for usefulness, not novelty.",
  },
  {
    title: "Sustainable by design",
    description: "Energy, materials and maintenance considered from day one.",
  },
  {
    title: "Clear coordination",
    description: "Structured planning that keeps every stage accountable.",
  },
];
