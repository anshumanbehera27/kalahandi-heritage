import type { ImageKey } from "./imageMap";

export interface Category {
  id: string;
  name: string;
  signatureDishId: string;
  heroImageKey: ImageKey;
}

export const CATEGORIES: Category[] = [
  {
    id: "starters",
    name: "Starters",
    signatureDishId: "paneer-tikka",
    heroImageKey: "starters",
  },
  {
    id: "mains",
    name: "Main Course",
    signatureDishId: "kalahandi-biryani",
    heroImageKey: "main-course",
  },
  {
    id: "chinese",
    name: "Chinese",
    signatureDishId: "chilli-chicken",
    heroImageKey: "indo-chinese",
  },
  {
    id: "breads-rice",
    name: "Breads & Rice",
    signatureDishId: "garlic-naan",
    heroImageKey: "tandoor",
  },
  {
    id: "sweets",
    name: "Sweets & Desserts",
    signatureDishId: "shahi-gulab-jamun",
    heroImageKey: "sweets-desserts",
  },
  {
    id: "beverages",
    name: "Beverages",
    signatureDishId: "kalahandi-sunset-cooler",
    heroImageKey: "beverages",
  },
];

export const CATEGORY_IDS = CATEGORIES.map((c) => c.id);
export type CategoryId = (typeof CATEGORIES)[number]["id"];
