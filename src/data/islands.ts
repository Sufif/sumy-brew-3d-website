import type { IslandId } from "@/store/useWorld";

export interface IslandInfo {
  id: IslandId;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  position: [number, number, number];
  radius: number;
}

export const ISLANDS: IslandInfo[] = [
  {
    id: "cafe",
    name: "Sumy Brew",
    tagline: "The main café island",
    description:
      "Our cream-walled, brown-roofed home in the sky. Round windows glow warm, little tables wait on the grass, and every stone path leads to the door.",
    features: ["Main café", "Outdoor seating", "Flower garden", "Stone pathways", "Glowing windows"],
    position: [0, 0, 0],
    radius: 5,
  },
  {
    id: "garden",
    name: "Cloud Garden",
    tagline: "A soft place to rest",
    description:
      "A smaller, peaceful island of soft grass, cotton-puff trees and wildflowers, with a little bench to rest while the clouds roll past.",
    features: ["Soft grass", "Cotton trees", "Wildflowers", "Resting bench"],
    position: [-13.5, 0.8, -5],
    radius: 3.2,
  },
  {
    id: "roastery",
    name: "Little Roastery",
    tagline: "Where every bean begins",
    description:
      "A miniature roasting cottage with a smoking chimney, warm lamplight, burlap sacks of beans and a copper drum turning slowly.",
    features: ["Wooden roastery", "Chimney", "Warm lighting", "Coffee sacks"],
    position: [7.5, 4, -21],
    radius: 3,
  },
  {
    id: "terrace",
    name: "Sky Terrace",
    tagline: "The best view in the sky",
    description:
      "A glass-domed pavilion with striped canopy, wooden railings, potted plants and glowing lanterns. Perfect for golden hour and starry evenings.",
    features: ["Outdoor seating", "Wooden railing", "Lanterns", "Sky views"],
    position: [12, 0.8, -5],
    radius: 3.4,
  },
];

export const getIsland = (id: IslandId) => ISLANDS.find((i) => i.id === id)!;
