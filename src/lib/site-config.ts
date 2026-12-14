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
    icon: "Trailer",
    summary:
      "Cross-country freight transport for bulk and palletized cargo, scaled to the size of your shipment.",
    details: [
      "Full and part truckloads across regional routes",
      "Flexible scheduling, including recurring weekly runs",
      "Careful handling from pickup through to delivery",
    ],
  },
  {
    slug: "last-mile-delivery",
    title: "Last-Mile Delivery",
    icon: "PackageCheck",
    summary:
      "Reliable delivery into urban and rural destinations where larger carriers can't reach.",
    details: [
      "Door-to-door delivery for smaller, time-sensitive loads",
      "Local knowledge of routes outside major road networks",
      "Direct coordination with your team on delivery windows",
    ],
  },
  {
    slug: "warehousing-distribution",
    title: "Warehousing & Distribution",
    icon: "Warehouse",
    summary:
      "Short- and long-term storage with pick, pack, and distribution tailored to your supply chain.",
    details: [
      "Secure short- and long-term storage space",
      "Pick-and-pack support ahead of onward distribution",
      "Coordinated handoff into our own delivery routes",
    ],
  },
  {
    slug: "heavy-equipment-transport",
    title: "Heavy Equipment Transport",
    icon: "Container",
    summary:
      "Specialized flatbed and low-bed transport for construction, agricultural, and industrial equipment.",
    details: [
      "Flatbed and low-bed capacity for oversized loads",
      "Experience moving construction and agricultural machinery",
      "Route and permit planning for heavy or wide cargo",
    ],
  },
] as const;

export const valueProps = [
  {
    icon: "MapPinned",
    title: "Regional Coverage",
    description:
      "Operating out of major hubs and extending routes into surrounding areas on request.",
  },
  {
    icon: "Truck",
    title: "Flexible Capacity",
    description:
      "From single pallets to full truckloads, matched to what your cargo actually needs.",
  },
  {
    icon: "Handshake",
    title: "Direct Communication",
    description:
      "Talk straight to the people planning your route and schedule, not a call queue.",
  },
  {
    icon: "ShieldCheck",
    title: "Careful Handling",
    description:
      "Consistent processes for loading, transport, and delivery, every run.",
  },
] as const;

export const aboutValues = [
  {
    icon: "Target",
    title: "Reliability First",
    description:
      "We plan routes and schedules so your cargo moves when we say it will.",
  },
  {
    icon: "MessageCircle",
    title: "Clear Communication",
    description:
      "You should never have to guess where your shipment stands. We keep you informed.",
  },
  {
    icon: "Settings2",
    title: "Built Around Your Cargo",
    description:
      "Every shipment is different. We match the fleet and route to what you're moving.",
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
