import type { CoreValue } from "@/types";

/** Production domain (configured in Vercel). */
export const SITE_URL = "https://varenodevelopers.com";

export const company = {
  name: "VARENO DEVELOPERS",
  shortName: "Vareno",
  /** Official tagline. */
  tagline: "Smart Development. Sustainable Future.",
  taglineLines: ["Smart Development.", "Sustainable Future."],
  footerStatement:
    "Smarter infrastructure for connected, future-ready communities.",
  description:
    "VARENO DEVELOPERS is an infrastructure and urban development company creating smart public infrastructure, digital advertising, solar, waste management and urban beautification solutions.",

  intro: [
    "VARENO DEVELOPERS is a forward-thinking infrastructure and urban development company dedicated to creating smarter, more functional and sustainable public environments.",
    "By combining innovative design, modern technology and practical development strategies, we conceptualize infrastructure solutions that respond to the evolving needs of cities, communities and businesses.",
    "Our focus extends across smart public infrastructure, digital advertising, sustainable energy, urban development and intelligent public facilities.",
  ],

  overview: [
    "VARENO DEVELOPERS is an infrastructure and urban development company focused on conceptualizing and developing innovative solutions for modern public environments.",
    "We bring together creative design, intelligent technology, sustainable practices and practical infrastructure strategies to address the changing needs of urban spaces.",
    "Our areas of focus include smart public infrastructure, digital advertising systems, renewable energy solutions, waste management, urban beautification and infrastructure project development.",
    "We believe meaningful infrastructure goes beyond physical construction. It creates better experiences, improves public convenience and contributes to the long-term development of communities.",
  ],

  philosophy: {
    heading: "Infrastructure with a Greater Purpose.",
    body: "We approach infrastructure as an opportunity to improve everyday life. By combining thoughtful planning, modern design and practical innovation, we aim to create public environments that are functional, sustainable and prepared for the future.",
  },

  sustainability:
    "We believe the future of infrastructure lies in the thoughtful integration of technology, sustainability and human-centered design. Our approach focuses on developing practical solutions that improve public environments while supporting long-term environmental and social value.",

  values: [
    {
      title: "Innovation",
      description:
        "Exploring new ideas and intelligent technologies to address evolving infrastructure needs.",
    },
    {
      title: "Sustainability",
      description:
        "Encouraging environmentally responsible and energy-efficient development.",
    },
    {
      title: "Quality",
      description:
        "Prioritizing thoughtful design, functionality and professional execution.",
    },
    {
      title: "Community",
      description:
        "Developing solutions that enhance public convenience and everyday experiences.",
    },
    {
      title: "Integrity",
      description:
        "Building professional relationships through transparency and responsible practices.",
    },
    {
      title: "Progress",
      description:
        "Supporting future-ready infrastructure and meaningful urban transformation.",
    },
  ] satisfies CoreValue[],

  vision: {
    title: "Building Smarter Cities. Creating Better Futures.",
    excerpt:
      "To become a leading infrastructure and urban development company, transforming public spaces into intelligent, sustainable and future-ready environments.",
    body: [
      "Our vision is to become a leading infrastructure and urban development company, transforming public spaces into intelligent, sustainable and future-ready environments.",
      "We envision cities and communities where innovative infrastructure, advanced technology, environmentally responsible solutions and modern public facilities work together to enhance everyday experiences.",
      "Through thoughtful development and forward-thinking innovation, we aspire to create smarter, more connected and resilient urban environments that deliver lasting value for generations to come.",
    ],
  },

  mission: {
    title: "Innovating Infrastructure. Improving Everyday Life.",
    excerpt:
      "To identify emerging infrastructure opportunities, transform innovative ideas into practical development concepts and deliver meaningful solutions that improve public spaces.",
    body: [
      "Our mission is to identify emerging infrastructure opportunities, transform innovative ideas into practical development concepts and deliver meaningful solutions that improve public spaces and urban environments.",
      "We are committed to integrating modern technology, sustainable practices, creative design and efficient project execution to develop intelligent public infrastructure that responds to the evolving needs of communities and businesses.",
      "Through responsible development and continuous innovation, we aim to enhance public convenience, support sustainable urban growth and create infrastructure that contributes to a better future.",
    ],
  },

  /** Founder's message (About page). Set `name` to show the founder's name in the signature. */
  founder: {
    name: "Muhammad Anu Fahis K" as string | null,
    title: "Founder",
    quote: "Infrastructure should do more than stand in a city. It should make everyday life better.",
    message: [
      "When we started VARENO DEVELOPERS, we began with a simple question: how can the public spaces people use every day become smarter, cleaner and more welcoming?",
      "Our vision is to transform public spaces into intelligent, sustainable and future-ready environments — places where innovative infrastructure, modern technology and responsible design work together for the communities they serve.",
      "Our mission shapes how we get there: identifying emerging infrastructure opportunities, turning innovative ideas into practical development concepts, and delivering solutions that improve public convenience and support sustainable urban growth.",
      "Every concept we develop, from smart bus shelters and digital displays to solar lighting and urban landscaping, is guided by innovation, quality, integrity and a genuine commitment to community. We are building for today, and for the generations who will inherit the cities we help shape.",
      "Thank you for your interest in VARENO DEVELOPERS. We look forward to building that future together.",
    ],
    pillars: [
      { title: "Vision", text: "Intelligent, sustainable and future-ready public spaces." },
      { title: "Mission", text: "Practical concepts that improve everyday life." },
      { title: "Promise", text: "Integrity, quality and long-term community value." },
    ],
  },

  commitments: [
    "Smarter public infrastructure",
    "Sustainable urban development",
    "Technology-driven innovation",
    "Improved public convenience",
    "Environmentally responsible solutions",
    "Long-term community value",
  ],

  innovation: {
    focusAreas: [
      {
        title: "Intelligent Public Facilities",
        note: "Shelters, kiosks and street furniture that inform, connect and serve.",
      },
      {
        title: "Smart Urban Technologies",
        note: "Sensors, displays and connected systems designed into the streetscape.",
      },
      {
        title: "Sustainable Energy Integration",
        note: "Solar generation built directly into public structures.",
      },
      {
        title: "Digital Infrastructure",
        note: "Display and information networks that support modern communication.",
      },
      {
        title: "Human-Centered Urban Design",
        note: "Comfort, accessibility and wellbeing as primary design inputs.",
      },
      {
        title: "Future-Ready Development Concepts",
        note: "Adaptable frameworks that can evolve with the city around them.",
      },
    ],
    supporting: [
      "Innovation begins with understanding how infrastructure can improve everyday experiences.",
      "At VARENO DEVELOPERS, we explore the possibilities of combining technology, design and sustainability to develop practical concepts that respond to modern urban challenges.",
    ],
  },
};
