import type { SiteImage } from "@/types";

/**
 * Central image registry. All visuals are AI-generated in Figma
 * (file: “Vareno Developers — Website Imagery”) and stored locally as WebP.
 * Replace any file in /public/images with final photography using the same name.
 */
const img = (
  name: string,
  alt: string,
  width: number,
  height: number,
): SiteImage => ({ src: `/images/${name}.webp`, alt, width, height });

export const images = {
  founder: img("founder-new", "Muhammad Anu Fahis K, Founder of VARENO DEVELOPERS", 960, 1280),
  heroBoulevard: img(
    "hero-boulevard",
    "Tree-lined modern boulevard at golden hour with a glass bus shelter and landscaped median",
    1536,
    864,
  ),
  smartBusShelter: img(
    "smart-bus-shelter",
    "Modern smart bus shelter with a glass canopy, digital passenger information display and timber bench",
    960,
    1280,
  ),
  ledBillboard: img(
    "led-billboard",
    "Large outdoor LED display on a contemporary building facade at blue hour",
    960,
    1280,
  ),
  smartCityAerial: img(
    "smart-city-aerial",
    "Aerial view of a planned modern district with tree-lined roads, a park and rooftop solar panels",
    1280,
    960,
  ),
  solarStreetLights: img(
    "solar-street-lights",
    "Row of slim solar-powered LED street lights along a landscaped pathway",
    960,
    1280,
  ),
  smartWasteStation: img(
    "smart-waste-station",
    "Solar-powered smart recycling station with separated compartments on a city plaza",
    960,
    1280,
  ),
  landscapedRoad: img(
    "landscaped-road",
    "Landscaped urban road with a planted green median, mature trees and a granite walkway",
    1280,
    960,
  ),
  architecturalModel: img(
    "architectural-model",
    "White architectural scale model of an urban district on a drafting table with blueprints",
    1280,
    960,
  ),
  stoneFacade: img(
    "stone-facade",
    "Contemporary travertine facade with vertical bronze fins against a pale sky",
    960,
    1280,
  ),
  solarPavilion: img(
    "solar-pavilion",
    "Public park pavilion with a solar panel canopy surrounded by native planting at golden hour",
    1536,
    864,
  ),
  skylineDusk: img(
    "skyline-dusk",
    "Modern city skyline at dusk seen across calm water from a green waterfront",
    1536,
    864,
  ),
  conceptShelterNight: img(
    "concept-shelter-night",
    "Concept visualisation of a next-generation smart bus shelter with solar roof and warm lighting at night",
    1280,
    960,
  ),
  urbanPlaza: img(
    "urban-plaza",
    "Pedestrian-friendly urban plaza with granite paving, a water feature and shade trees",
    1280,
    960,
  ),
  solarKiosk: img(
    "solar-kiosk",
    "Solar-powered public facility pavilion with charging points and a water station in a park",
    1280,
    960,
  ),
  siteSurvey: img(
    "site-survey",
    "Surveying instrument on a tripod at a city street corner during an urban site study",
    1280,
    960,
  ),
  designDrawings: img(
    "design-drawings",
    "Technical drawings of a shelter structure with a compass and a white prototype model",
    1280,
    960,
  ),
  digitalAdPanel: img(
    "digital-ad-panel",
    "Freestanding digital advertising panel with a bronze frame on a modern sidewalk",
    960,
    1280,
  ),
  shelterInstallation: img(
    "shelter-installation",
    "Installation crew fitting a glass panel to a modern bus shelter",
    1280,
    960,
  ),
  quietInterior: img(
    "quiet-interior",
    "Calm contemporary interior with warm light falling across a travertine floor and an olive tree",
    960,
    1280,
  ),
  publicGarden: img(
    "public-garden",
    "Urban public garden with a curved stone path, flowering beds and a reflecting pond",
    1280,
    960,
  ),
} satisfies Record<string, SiteImage>;
