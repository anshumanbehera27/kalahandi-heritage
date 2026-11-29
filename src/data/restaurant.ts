export const RESTAURANT = {
  name: "The Kalahandi Heritage",
  tagline: "Modern Odia Fine Dining",
  essence: "Rooted in heritage. Made to be shared.",
  since: "Est. 2026",
  address: {
    line1: "Near Satsang Vihar, Junagarh Road",
    line2: "Bhawanipatna, Odisha — 766001",
    full: "Near Satsang Vihar, Junagarh Road, Bhawanipatna, Odisha – 766001, India",
  },
  phone: {
    display: "+91 91782 87532",
    href: "tel:+919178287532",
  },
  email: "thekalahandiheritage@gmail.com",
  instagram: {
    handle: "@the_kalahandi_heritage",
    href: "https://instagram.com/the_kalahandi_heritage",
  },
  whatsapp: {
    display: "WhatsApp direct",
    href: "https://wa.me/919178287532",
    reserveText:
      "Hi, I'd like to reserve a table at The Kalahandi Heritage.",
  },
  website: "https://www.thekalahandiheritage.com/",
  hours: [
    { day: "Tuesday – Sunday", lunch: "12:00 PM – 3:30 PM", dinner: "7:00 PM – 11:00 PM" },
    { day: "Monday", closed: "Closed for herb prep" },
  ],
  services: [
    "Dining",
    "Takeaway",
    "Delivery via partner platforms",
    "Private celebrations",
    "Conference and banquet halls",
    "Parking",
    "Wheelchair accessibility",
  ],
  mapsQuery:
    "The Kalahandi Heritage, Near Satsang Vihar, Junagarh Road, Bhawanipatna, Odisha 766001",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/#our-story" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Visit", href: "/#visit" },
] as const;

export const whatsappReserveUrl = () => {
  const text = encodeURIComponent(RESTAURANT.whatsapp.reserveText);
  return `${RESTAURANT.whatsapp.href}?text=${text}`;
};

export type Restaurant = typeof RESTAURANT;
