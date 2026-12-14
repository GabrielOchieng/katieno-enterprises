export const siteConfig = {
  name: "Katieno Enterprises",
  tagline: "Reliable freight & haulage across the region",
  phone: "+254 700 000 000",
  email: "info@katieno.co.ke",
  address: "Industrial Area, Nairobi, Kenya",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    slug: "long-haul-trucking",
    title: "Long-Haul Trucking",
    summary:
      "Cross-country freight transport for bulk and palletized cargo, with real-time tracking from pickup to delivery.",
  },
  {
    slug: "last-mile-delivery",
    title: "Last-Mile Delivery",
    summary:
      "Fast, reliable delivery into urban and rural destinations where larger carriers can't reach.",
  },
  {
    slug: "warehousing-distribution",
    title: "Warehousing & Distribution",
    summary:
      "Short- and long-term storage with pick, pack, and distribution services tailored to your supply chain.",
  },
  {
    slug: "heavy-equipment-transport",
    title: "Heavy Equipment Transport",
    summary:
      "Specialized flatbed and low-bed transport for construction, agricultural, and industrial equipment.",
  },
] as const;

export const serviceAreas = [
  "Nairobi",
  "Mombasa",
  "Kisumu",
  "Nakuru",
  "Eldoret",
  "Thika",
] as const;
