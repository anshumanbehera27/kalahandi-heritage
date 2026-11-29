import type { ImageKey } from "./imageMap";

export type DietaryType = "veg" | "non-veg";

export interface Dish {
  id: string;
  name: string;
  categoryId: string;
  pricePaise: number;
  halfPricePaise?: number;
  dietary: DietaryType;
  chefSignature?: boolean;
  imageKey: ImageKey;
}

export const DISHES: Dish[] = [
  // Starters
  { id: "paneer-tikka",         name: "Paneer Tikka",              categoryId: "starters",    pricePaise: 28000, dietary: "veg",     chefSignature: true, imageKey: "tandoor" },
  { id: "crispy-corn",          name: "Crispy Corn",               categoryId: "starters",    pricePaise: 18000, dietary: "veg",                          imageKey: "food-3" },
  { id: "chicken-boti-kebab",   name: "Chicken Boti Kebab",        categoryId: "starters",    pricePaise: 32000, dietary: "non-veg",                      imageKey: "food-1" },
  { id: "prawn-tempura",        name: "Prawn Tempura",             categoryId: "starters",    pricePaise: 42000, dietary: "non-veg",                      imageKey: "seafood" },

  // Main Course
  { id: "kalahandi-biryani",    name: "Kalahandi Special Biryani", categoryId: "mains",       pricePaise: 35000, halfPricePaise: 18000, dietary: "non-veg", chefSignature: true, imageKey: "main-course" },
  { id: "paneer-butter-masala", name: "Paneer Butter Masala",      categoryId: "mains",       pricePaise: 30000, halfPricePaise: 16000, dietary: "veg",                          imageKey: "food-4" },
  { id: "mutton-rogan-josh",    name: "Mutton Rogan Josh",         categoryId: "mains",       pricePaise: 42000, halfPricePaise: 23000, dietary: "non-veg",                      imageKey: "food-2" },
  { id: "chicken-curry",        name: "Chicken Curry",             categoryId: "mains",       pricePaise: 34000, halfPricePaise: 19000, dietary: "non-veg",                      imageKey: "non-vegetarian" },

  // Chinese
  { id: "veg-hakka-noodles",    name: "Veg Hakka Noodles",         categoryId: "chinese",     pricePaise: 22000, dietary: "veg",                                                 imageKey: "chinese" },
  { id: "chilli-chicken",       name: "Chilli Chicken",            categoryId: "chinese",     pricePaise: 32000, dietary: "non-veg", chefSignature: true,                        imageKey: "indo-chinese" },
  { id: "schezwan-fried-rice",  name: "Schezwan Fried Rice",       categoryId: "chinese",     pricePaise: 24000, dietary: "veg",                                                 imageKey: "food-5" },
  { id: "hakka-noodles",        name: "Hakka Noodles",             categoryId: "chinese",     pricePaise: 35000, halfPricePaise: 19900, dietary: "veg",                          imageKey: "food-2" },

  // Breads & Rice
  { id: "garlic-naan",          name: "Garlic Naan",               categoryId: "breads-rice", pricePaise: 6000,  dietary: "veg",     chefSignature: true,                       imageKey: "food-1" },
  { id: "lachha-paratha",       name: "Lachha Paratha",            categoryId: "breads-rice", pricePaise: 7000,  dietary: "veg",                                                 imageKey: "food-4" },
  { id: "jeera-rice",           name: "Jeera Rice",                categoryId: "breads-rice", pricePaise: 18000, dietary: "veg",                                                 imageKey: "food-5" },

  // Sweets
  { id: "shahi-gulab-jamun",    name: "Shahi Gulab Jamun",         categoryId: "sweets",      pricePaise: 15000, dietary: "veg",     chefSignature: true,                       imageKey: "sweets-desserts" },

  // Beverages
  { id: "kalahandi-sunset-cooler", name: "Kalahandi Sunset Cooler", categoryId: "beverages",  pricePaise: 19000, dietary: "veg",     chefSignature: true,                       imageKey: "beverages" },
];

export const DISHES_BY_ID: Record<string, Dish> = Object.fromEntries(
  DISHES.map((d) => [d.id, d])
);

export const getDish = (id: string): Dish | undefined => DISHES_BY_ID[id];

export const dishesInCategory = (categoryId: string): Dish[] =>
  DISHES.filter((d) => d.categoryId === categoryId);

export const hasPortions = (dish: Dish): boolean =>
  typeof dish.halfPricePaise === "number";
