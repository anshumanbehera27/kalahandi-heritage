export const IMAGE_MAP = {
  // brand
  "logo": "/images/brand/logo.png",
  "hero-dish": "/images/brand/hero-dish.png",
  "hero-dish-dark": "/images/brand/hero-dish-dark.jpg",
  "hero-dish-dark-alt": "/images/brand/hero-dish-dark-alt.jpg",
  "hero-dish-alt": "/images/brand/hero-dish-alt.jpg",

  // categories
  "indian-cuisine": "/images/categories/indian-cuisine.jpg",
  "indo-chinese": "/images/categories/indo-chinese.jpg",
  "indo-chinese-alt": "/images/categories/indo-chinese-alt.jpg",
  "chinese": "/images/categories/chinese.jpg",
  "chinese-alt": "/images/categories/chinese-alt.jpg",
  "tandoor": "/images/categories/tandoor.jpg",
  "tandoor-alt": "/images/categories/tandoor-alt.jpg",
  "seafood": "/images/categories/seafood.jpg",
  "seafood-alt": "/images/categories/seafood-alt.jpg",
  "sweets-desserts": "/images/categories/sweets-desserts.jpg",
  "sweets-desserts-alt": "/images/categories/sweets-desserts-alt.jpg",
  "beverages": "/images/categories/beverages.jpg",
  "beverages-alt": "/images/categories/beverages-alt.jpg",
  "specials": "/images/categories/specials.jpg",
  "starters": "/images/categories/starters.jpg",
  "main-course": "/images/categories/main-course.jpg",
  "main-course-alt": "/images/categories/main-course-alt.jpg",
  "vegetarian": "/images/categories/vegetarian.jpg",
  "non-vegetarian": "/images/categories/non-vegetarian.jpg",

  // dishes
  "food-1": "/images/dishes/food-1.jpg",
  "food-2": "/images/dishes/food-2.jpg",
  "food-3": "/images/dishes/food-3.jpg",
  "food-4": "/images/dishes/food-4.jpg",
  "food-5": "/images/dishes/food-5.jpg",

  // story
  "story-dining": "/images/story/story-dining.jpg",
  "story-dish": "/images/story/story-dish.jpg",
  "temple": "/images/story/temple.jpg",
  "hills-sunrise": "/images/story/hills-sunrise.jpg",

  // people
  "chef-plating": "/images/people/chef-plating.jpg",
  "people-1": "/images/people/people-1.jpg",
  "people-2": "/images/people/people-2.jpg",
  "people-3": "/images/people/people-3.jpg",

  // ambience
  "ambience-1": "/images/ambience/ambience-1.jpg",
  "ambience-2": "/images/ambience/ambience-2.jpg",
  "ambience-3": "/images/ambience/ambience-3.jpg",
  "ambience-4": "/images/ambience/ambience-4.jpg",
  "ambience-5": "/images/ambience/ambience-5.jpg",
  "space-1": "/images/ambience/space-1.jpg",
  "space-2": "/images/ambience/space-2.jpg",
  "space-3": "/images/ambience/space-3.jpg",
  "events-1": "/images/ambience/events-1.jpg",
  "events-2": "/images/ambience/events-2.jpg",
  "events-3": "/images/ambience/events-3.jpg",
  "cta-table": "/images/ambience/cta-table.jpg",
} as const;

export type ImageKey = keyof typeof IMAGE_MAP;

export const img = (key: ImageKey): string => IMAGE_MAP[key];
