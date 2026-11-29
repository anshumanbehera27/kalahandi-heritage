export const DISH_BLURBS: Record<string, string> = {
  "paneer-tikka":
    "Cottage cheese marinated in yoghurt, kissed by clay-oven heat.",
  "crispy-corn": "Golden corn tossed with curry leaves and chilli crunch.",
  "chicken-boti-kebab": "Char-grilled boneless chicken, smoky and tender.",
  "prawn-tempura": "Coastal prawns in a feather-light tempura shell.",
  "kalahandi-biryani": "Twelve-hour dum biryani with heritage spice blend.",
  "paneer-butter-masala": "Velvet tomato gravy, fenugreek leaf finish.",
  "mutton-rogan-josh":
    "Slow-braised mutton with Kashmiri chilli and ginger.",
  "chicken-curry": "Clay-pot chicken simmered in heritage masala.",
  "veg-hakka-noodles": "Wok-tossed noodles with crisp garden vegetables.",
  "chilli-chicken":
    "Street-fusion favourite with chilli glaze and spring onion.",
  "schezwan-fried-rice":
    "Jasmine rice with fiery schezwan and crunchy aromatics.",
  "hakka-noodles": "Signature Hakka-style noodles, two portions.",
  "garlic-naan": "Tandoor-baked naan brushed with garlic and butter.",
  "lachha-paratha": "Flaky layered paratha, wood-fired crisp.",
  "jeera-rice": "Cumin-tempered basmati, fragrant and clean.",
  "shahi-gulab-jamun": "Warm milk dumplings in cardamom-rose syrup.",
  "kalahandi-sunset-cooler":
    "Botanical cooler of citrus, mint and toasted spice.",
};

export const blurbFor = (dishId: string): string | undefined =>
  DISH_BLURBS[dishId];
