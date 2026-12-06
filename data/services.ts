import type { Service } from "@/types";
import { images } from "./images";

export const servicesIntro = {
  label: "Our Solutions & Services",
  heading: ["Innovative Infrastructure.", "Intelligent Solutions."],
  description:
    "We develop forward-thinking infrastructure and technology-driven solutions designed to create smarter, more sustainable and better-connected communities.",
};

export const services: Service[] = [
  {
    id: "smart-public-infrastructure",
    number: "01",
    title: "Smart Public Infrastructure",
    short:
      "Intelligent shelters, street furniture and public facilities that make everyday spaces more comfortable and connected.",
    headline: "Reimagining Public Spaces for Modern Life.",
    description: [
      "We conceptualize and develop intelligent public infrastructure that enhances accessibility, convenience and functionality in everyday urban environments.",
      "By integrating modern design and intelligent technology, our solutions aim to create more comfortable, efficient and connected public spaces.",
    ],
    items: [
      "Smart Bus Shelters",
      "Modern Public Waiting Spaces",
      "Smart Street Furniture",
      "Public Charging Facilities",
      "Digital Passenger Information Systems",
    ],
    image: images.smartBusShelter,
    secondaryImage: images.conceptShelterNight,
    category: "Smart Public Infrastructure",
  },
  {
    id: "digital-advertising-solutions",
    number: "02",
    title: "Digital Advertising Solutions",
    short:
      "Modern display infrastructure that connects brands with audiences while complementing the urban landscape.",
    headline: "Connecting Brands with Modern Urban Environments.",
    description: [
      "We develop innovative digital advertising infrastructure that combines modern display technology with strategically designed urban spaces.",
      "Our solutions focus on creating impactful communication platforms that support commercial visibility while complementing contemporary public environments.",
    ],
    items: [
      "Outdoor LED Display Systems",
      "Digital Advertising Networks",
      "Smart Advertising Panels",
      "Digital Signage Solutions",
      "Commercial Advertising Infrastructure",
    ],
    image: images.ledBillboard,
    secondaryImage: images.digitalAdPanel,
    category: "Digital Advertising",
  },
  {
    id: "smart-city-urban-development",
    number: "03",
    title: "Smart City & Urban Development",
    short:
      "Development concepts for organized, accessible and future-ready towns and cities.",
    headline: "Designing Cities for a Smarter Tomorrow.",
    description: [
      "We explore intelligent urban development concepts that improve infrastructure, strengthen connectivity and enhance the functionality of cities and towns.",
      "Our approach focuses on creating organized, accessible and future-ready urban environments that respond to the changing needs of communities.",
    ],
    items: [
      "Smart Town Development Concepts",
      "Urban Infrastructure Development",
      "Public Space Improvement",
      "Pedestrian-Friendly Spaces",
      "Modern Urban Facilities",
    ],
    image: images.smartCityAerial,
    secondaryImage: images.urbanPlaza,
    category: "Urban Development",
  },
  {
    id: "solar-sustainable-solutions",
    number: "04",
    title: "Solar & Sustainable Solutions",
    short:
      "Solar energy and energy-efficient technology built into practical public facilities.",
    headline: "Powering Progress Responsibly.",
    description: [
      "We promote environmentally responsible infrastructure through the integration of solar energy, energy-efficient technologies and sustainable public facilities.",
      "Our solutions aim to reduce environmental impact while supporting practical, efficient and future-ready urban development.",
    ],
    items: [
      "Solar-Powered Infrastructure",
      "Solar Street Lighting",
      "Energy-Efficient Infrastructure Solutions",
      "Renewable Energy Integration",
      "Sustainable Public Facilities",
    ],
    image: images.solarStreetLights,
    secondaryImage: images.solarKiosk,
    category: "Solar Solutions",
  },
  {
    id: "smart-waste-management",
    number: "05",
    title: "Smart Waste Management",
    short:
      "Intelligent bins and collection infrastructure for cleaner, better-organized public spaces.",
    headline: "Creating Cleaner, Smarter Communities.",
    description: [
      "We develop modern waste management infrastructure concepts that improve public cleanliness, enhance collection efficiency and support environmentally responsible urban environments.",
      "By integrating intelligent technology and practical design, we aim to contribute to cleaner and more organized public spaces.",
    ],
    items: [
      "Smart Public Waste Bins",
      "Solar-Powered Smart Bins",
      "Digital Advertising Integration",
      "Modern Waste Collection Infrastructure",
      "Smart Waste Management Concepts",
    ],
    image: images.smartWasteStation,
    category: "Waste Management",
  },
  {
    id: "urban-beautification-landscaping",
    number: "06",
    title: "Urban Beautification & Landscaping",
    short:
      "Greenery and thoughtful design that turn roads and public areas into welcoming places.",
    headline: "Transforming Public Spaces into Inspiring Environments.",
    description: [
      "We develop urban beautification and landscaping concepts that enhance the visual appeal, functionality and overall experience of public spaces.",
      "Our approach combines greenery, thoughtful planning and contemporary design to create welcoming and visually balanced urban environments.",
    ],
    items: [
      "Roadside Beautification",
      "Green Spaces Development",
      "Public Garden Concepts",
      "Modern Street Landscaping",
      "Pedestrian Area Improvement",
    ],
    image: images.landscapedRoad,
    secondaryImage: images.publicGarden,
    category: "Urban Beautification",
  },
  {
    id: "infrastructure-design-project-development",
    number: "07",
    title: "Infrastructure Design & Project Development",
    short:
      "Concept planning, visualization and coordination that turn ideas into achievable projects.",
    headline: "Transforming Innovative Ideas into Practical Infrastructure.",
    description: [
      "We support infrastructure development through creative concept planning, architectural visualization, customized design solutions and project coordination.",
      "Our approach connects innovative ideas with practical development strategies, helping transform infrastructure opportunities into structured, achievable project concepts.",
    ],
    items: [
      "Infrastructure Concept Development",
      "3D Architectural Visualization",
      "Project Planning & Design",
      "Customized Infrastructure Solutions",
      "Project Implementation Coordination",
    ],
    image: images.architecturalModel,
    secondaryImage: images.designDrawings,
    category: "Infrastructure Design",
  },
];

export const serviceHref = (id: string) => `/services/#${id}`;
