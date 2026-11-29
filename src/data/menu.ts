export type MenuCategory = "Coffee" | "Tea" | "Bakes";
export type ArtKey = "cappuccino" | "latte" | "mocha" | "tea" | "croissant" | "cake";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  art: ArtKey;
  tag?: string;
}

export const MENU: MenuItem[] = [
  {
    id: "cloud-cappuccino",
    name: "Cloud Cappuccino",
    description: "A smooth cappuccino topped with soft, creamy foam.",
    price: 220,
    category: "Coffee",
    art: "cappuccino",
    tag: "Signature",
  },
  {
    id: "sunset-latte",
    name: "Sunset Latte",
    description: "A warm latte inspired by golden sunset colors.",
    price: 260,
    category: "Coffee",
    art: "latte",
  },
  {
    id: "little-dream-mocha",
    name: "Little Dream Mocha",
    description: "A rich chocolate mocha with a comforting finish.",
    price: 280,
    category: "Coffee",
    art: "mocha",
  },
  {
    id: "skyberry-iced-tea",
    name: "Skyberry Iced Tea",
    description: "A refreshing iced tea with a light fruity flavor.",
    price: 240,
    category: "Tea",
    art: "tea",
  },
  {
    id: "honey-cloud-croissant",
    name: "Honey Cloud Croissant",
    description: "A buttery croissant with a delicate honey finish.",
    price: 190,
    category: "Bakes",
    art: "croissant",
  },
  {
    id: "floating-island-cake",
    name: "Floating Island Cake",
    description: "A signature dessert inspired by the café's floating world.",
    price: 340,
    category: "Bakes",
    art: "cake",
    tag: "House special",
  },
];

export const getMenuItem = (id: string) => MENU.find((m) => m.id === id)!;
