export const siteConfig = {
  name: "Katieno Enterprises",
  tagline: "Reliable freight & haulage across East Africa",
  description:
    "Katieno Enterprises moves freight across East Africa — long-haul trucking, last-mile delivery, warehousing, and heavy equipment transport, planned and run by a team you can talk to directly.",
  phone: "+254 725 376 635",
  // Digits only (with country code, no "+"), for wa.me links.
  whatsapp: "254725376635",
  email: "info@katieno.co.ke",
  address: "Industrial Area, Nairobi, Kenya",
  // Placeholder until a production domain is registered — update before launch.
  url: "https://katieno.co.ke",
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

export const countriesServed = [
  "Kenya",
  "Uganda",
  "Tanzania",
  "Rwanda",
  "Burundi",
  "South Sudan",
  "DR Congo",
] as const;

export const faqs = [
  {
    question: "What areas does Katieno Enterprises serve?",
    answer:
      "We're based in Nairobi, Kenya, and run routes across East Africa, including Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, and DR Congo. Within Kenya we operate out of major hubs including Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, and Thika, extending into surrounding areas on request.",
  },
  {
    question: "What types of cargo can you transport?",
    answer:
      "From single pallets to full truckloads, including bulk and palletized goods, time-sensitive last-mile deliveries, and oversized construction, agricultural, or industrial equipment that needs flatbed or low-bed transport.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Tell us about your cargo, pickup and delivery points, and timing through our contact form or by phone. We'll get back to you with a straightforward quote and recommend the right service for your shipment.",
  },
  {
    question: "Do you offer storage as well as transport?",
    answer:
      "Yes. We offer short- and long-term warehousing with pick-and-pack support, coordinated directly into our own delivery routes so your goods move on without a separate handoff.",
  },
] as const;
