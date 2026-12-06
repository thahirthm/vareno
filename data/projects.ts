import type { Project, ProjectCategory, ProjectStatus } from "@/types";
import { images } from "./images";

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Smart Public Infrastructure",
  "Digital Advertising",
  "Urban Development",
  "Solar Solutions",
  "Waste Management",
  "Urban Beautification",
  "Infrastructure Design",
];

export const projectStatuses: { status: ProjectStatus; note: string }[] = [
  { status: "Concept", note: "Design idea and visualization" },
  { status: "Proposed", note: "Submitted for consideration" },
  { status: "Ongoing", note: "In development" },
  { status: "Completed", note: "Delivered and verified" },
];

/**
 * Locally maintained concept portfolio.
 * Every item is a design concept. Update `status` only with verified information.
 * Visuals are AI-generated concept visualizations, not photographs of installations.
 */
export const projects: Project[] = [
  {
    id: "next-gen-smart-shelter",
    title: "Next-Generation Smart Bus Shelter",
    category: "Smart Public Infrastructure",
    status: "Concept",
    summary: "A solar-roofed shelter with integrated lighting and live passenger information.",
    details:
      "A shelter concept that combines a slim solar canopy, warm indirect lighting and a digital information totem, creating a comfortable and well-lit waiting environment after dark.",
    features: ["Rooftop solar canopy", "Digital information totem", "Indirect LED lighting", "Integrated seating"],
    image: images.conceptShelterNight,
  },
  {
    id: "modern-waiting-space",
    title: "Modern Public Waiting Space",
    category: "Smart Public Infrastructure",
    status: "Concept",
    summary: "A frameless glass shelter with seating, planting and charging.",
    details:
      "A light, transparent waiting space that prioritizes visibility, weather protection and comfort, with room for passenger information and device charging.",
    features: ["Frameless glass canopy", "Passenger information display", "Device charging", "Integrated planter"],
    image: images.smartBusShelter,
  },
  {
    id: "integrated-ad-panel",
    title: "Integrated Digital Advertising Panel",
    category: "Digital Advertising",
    status: "Concept",
    summary: "A slim double-sided display designed to sit quietly within the streetscape.",
    details:
      "A freestanding digital panel with a refined bronze frame, sized for pedestrian sightlines and designed to complement contemporary public environments.",
    features: ["Double-sided display", "Pedestrian-scale format", "Refined metal housing", "Network-ready"],
    image: images.digitalAdPanel,
  },
  {
    id: "facade-led-display",
    title: "Architectural LED Display",
    category: "Digital Advertising",
    status: "Concept",
    summary: "Large-format digital display integrated into a building facade.",
    details:
      "A concept for high-visibility digital advertising infrastructure that is integrated with the architecture rather than added onto it.",
    features: ["Large-format LED", "Facade integration", "High visibility", "Night-time presence"],
    image: images.ledBillboard,
  },
  {
    id: "smart-town-district",
    title: "Smart Town District",
    category: "Urban Development",
    status: "Concept",
    summary: "An organized district plan with green corridors and rooftop solar.",
    details:
      "A smart town development concept exploring connected road networks, generous public parks and energy-conscious buildings.",
    features: ["Connected road network", "Central green space", "Rooftop solar", "Walkable blocks"],
    image: images.smartCityAerial,
  },
  {
    id: "pedestrian-plaza",
    title: "Pedestrian Plaza Improvement",
    category: "Urban Development",
    status: "Concept",
    summary: "A shaded, walkable public square with water and seating.",
    details:
      "A public space improvement concept focused on shade, comfortable seating and calm, pedestrian-first circulation.",
    features: ["Shade tree rows", "Water feature", "Durable granite paving", "Public seating"],
    image: images.urbanPlaza,
  },
  {
    id: "solar-public-facility",
    title: "Solar-Powered Public Facility",
    category: "Solar Solutions",
    status: "Concept",
    summary: "A compact park pavilion offering charging, water and shade.",
    details:
      "A self-powered public facility concept that brings useful services into parks and public areas while generating its own energy.",
    features: ["Angled solar roof", "Phone charging", "Drinking water point", "Timber cladding"],
    image: images.solarKiosk,
  },
  {
    id: "solar-lighting-corridor",
    title: "Solar Street Lighting Corridor",
    category: "Solar Solutions",
    status: "Concept",
    summary: "Slim self-powered street lights for pathways and green corridors.",
    details:
      "A lighting concept using integrated solar modules to illuminate pathways and parks with minimal infrastructure requirements.",
    features: ["Integrated solar modules", "LED luminaires", "Minimal cabling", "Slim steel poles"],
    image: images.solarStreetLights,
  },
  {
    id: "solar-recycling-station",
    title: "Solar Smart Recycling Station",
    category: "Waste Management",
    status: "Concept",
    summary: "Separated recycling with solar power and an integrated display.",
    details:
      "A smart waste station concept with clearly separated streams, a solar-powered lid and a slim digital panel that can carry public information or advertising.",
    features: ["Three-stream separation", "Solar-powered", "Integrated display", "Robust materials"],
    image: images.smartWasteStation,
  },
  {
    id: "green-boulevard",
    title: "Green Boulevard Landscaping",
    category: "Urban Beautification",
    status: "Concept",
    summary: "Planted medians and tree-lined walkways for a calmer street.",
    details:
      "A roadside beautification concept using layered planting, mature trees and generous walkways to soften the street environment.",
    features: ["Planted median", "Tree-lined walkway", "Ornamental grasses", "Public benches"],
    image: images.landscapedRoad,
  },
  {
    id: "public-garden",
    title: "Urban Public Garden",
    category: "Urban Beautification",
    status: "Concept",
    summary: "A restful garden with a winding path and reflecting pond.",
    details:
      "A public garden concept offering a quiet green retreat within the city, with flowering beds, open lawns and a reflecting pond.",
    features: ["Curved stone path", "Reflecting pond", "Flowering beds", "Open lawns"],
    image: images.publicGarden,
  },
  {
    id: "district-masterplan",
    title: "District Masterplan Visualization",
    category: "Infrastructure Design",
    status: "Concept",
    summary: "Physical model and drawings to communicate a development idea.",
    details:
      "An example of the design and visualization work used to explore, test and present infrastructure concepts before development.",
    features: ["Scale model", "Masterplan drawings", "3D visualization", "Planning studies"],
    image: images.architecturalModel,
  },
];
