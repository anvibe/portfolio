export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  description: string;
  gradient: string;
  role: string[];
};

export const projects: Project[] = [
  {
    slug: "aurum-house",
    title: "Aurum House",
    client: "Aurum House",
    year: "2024",
    category: "Web Experience",
    description:
      "A scroll-driven digital flagship for a jewellery maison, translating the tactility of hand-set stones into motion and light.",
    gradient: "linear-gradient(135deg, #cfa46b 0%, #7a5230 55%, #241c14 100%)",
    role: ["Creative Direction", "Design", "Development"],
  },
  {
    slug: "northfold",
    title: "Northfold",
    client: "Northfold Studio",
    year: "2024",
    category: "Brand & Site",
    description:
      "An editorial identity and site system for an architecture practice, built around folded paper geometry and quiet typography.",
    gradient: "linear-gradient(135deg, #9aa79b 0%, #4b564c 55%, #1c211c 100%)",
    role: ["Art Direction", "Development"],
  },
  {
    slug: "salt-and-ash",
    title: "Salt & Ash",
    client: "Salt & Ash",
    year: "2023",
    category: "Interactive Film",
    description:
      "A cinematic, interactive lookbook for a restaurant group, pairing generous whitespace with sound-reactive transitions.",
    gradient: "linear-gradient(135deg, #d8c9b5 0%, #8a7461 55%, #2b241c 100%)",
    role: ["Design", "Motion", "Development"],
  },
  {
    slug: "vessel",
    title: "Vessel",
    client: "Vessel Watches",
    year: "2023",
    category: "Product Configurator",
    description:
      "A real-time 3D configurator for a watchmaker's made-to-order line, rendering materials and complications in-browser.",
    gradient: "linear-gradient(135deg, #b7c4d1 0%, #4d5f72 55%, #171e26 100%)",
    role: ["Technical Direction", "3D", "Development"],
  },
  {
    slug: "meridian",
    title: "Meridian",
    client: "Meridian Capital",
    year: "2022",
    category: "Corporate Site",
    description:
      "A restrained, data-forward site for an investment firm, balancing editorial storytelling with dense financial disclosure.",
    gradient: "linear-gradient(135deg, #c8b6a6 0%, #6b5646 55%, #221a14 100%)",
    role: ["Design", "Development"],
  },
  {
    slug: "hollow-oak",
    title: "Hollow Oak",
    client: "Hollow Oak Films",
    year: "2022",
    category: "Portfolio Site",
    description:
      "A grain-textured showreel platform for a film director, built for long-form video with minimal chrome.",
    gradient: "linear-gradient(135deg, #a89b8d 0%, #55483c 55%, #1a140f 100%)",
    role: ["Design", "Development"],
  },
];
