export const siteConfig = {
  name: "Katieno Enterprises",
  tagline: "Moving business forward, across East Africa",
  description:
    "Katieno Enterprises operates its own fleet of commercial trucks and trailers across East Africa — long-haul trucking, last-mile delivery, warehousing, and heavy equipment transport, planned and run by a team you can talk to directly.",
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
    applications: [
      "Bulk and palletized goods moving between cities or countries",
      "Recurring weekly or monthly freight runs",
      "Cross-border cargo within our East African service area",
    ],
    faqs: [
      {
        question: "Can you handle recurring, scheduled runs?",
        answer:
          "Yes. Many of our long-haul customers run weekly or monthly routes with us — we plan the schedule around your supply chain rather than one-off trips.",
      },
      {
        question: "Do you cross borders into neighbouring countries?",
        answer:
          "Yes, we run long-haul routes across our East African service area — Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, and DR Congo.",
      },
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
    applications: [
      "Time-sensitive deliveries to urban addresses",
      "Final-leg delivery into rural or harder-to-reach locations",
      "Smaller loads that don't need a full truckload",
    ],
    faqs: [
      {
        question: "What size of load do you handle for last-mile delivery?",
        answer:
          "From single parcels and pallets up to smaller truckloads — we size the vehicle to the job rather than requiring a minimum load.",
      },
      {
        question: "Can you deliver outside major towns?",
        answer:
          "Yes — our local route knowledge covers rural and harder-to-reach destinations beyond the main urban centres.",
      },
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
    applications: [
      "Overflow or seasonal inventory storage",
      "Staging goods ahead of distribution to multiple destinations",
      "Pick-and-pack fulfillment before onward delivery",
    ],
    faqs: [
      {
        question: "Do you offer both short- and long-term storage?",
        answer:
          "Yes, we offer short- and long-term warehousing with pick-and-pack support, coordinated directly into our own delivery routes.",
      },
      {
        question: "Can storage and delivery be handled as one job?",
        answer:
          "Yes — goods move from storage straight into our own distribution routes without a separate handoff to another carrier.",
      },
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
    applications: [
      "Construction machinery and site equipment",
      "Agricultural equipment and implements",
      "Oversized or industrial cargo needing flatbed/low-bed transport",
    ],
    faqs: [
      {
        question: "Do you handle permits for oversized loads?",
        answer:
          "Yes, we plan the route and handle the permit requirements for heavy or wide cargo as part of the job.",
      },
      {
        question: "What kind of equipment can you transport?",
        answer:
          "Construction, agricultural, and industrial machinery that needs flatbed or low-bed capacity — tell us the equipment and dimensions and we'll confirm the right setup.",
      },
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
    title: "Company-Owned Fleet",
    description:
      "We operate our own fleet, from single pallets to full truckloads, matched to what your cargo actually needs.",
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

// Vehicle categories our fleet covers, matched to the services they
// support. Deliberately no fleet size, brands, or models — we don't publish
// those specifics. Images are illustrative stock-style photography, not
// photos of our actual vehicles — swap for real fleet photography when
// available.
export const fleetCategories = [
  {
    icon: "Trailer",
    title: "Articulated Trucks & Trailers",
    description:
      "Full and part truckload capacity for long-haul freight between cities and across borders.",
    image: "/images/fleet/articulated-truck.jpg",
    imageAlt: "Articulated truck and trailer driving on a highway",
  },
  {
    icon: "PackageCheck",
    title: "Delivery Vans & Light Trucks",
    description:
      "Sized for smaller, time-sensitive loads on last-mile and urban delivery routes.",
    image: "/images/fleet/delivery-van.jpg",
    imageAlt: "Delivery van parked on an urban street",
  },
  {
    icon: "Container",
    title: "Flatbed & Low-Bed Trailers",
    description:
      "Specialized capacity for oversized construction, agricultural, and industrial equipment.",
    image: "/images/fleet/flatbed-trailer.jpg",
    imageAlt: "Flatbed low-bed trailer transporting an excavator",
  },
  {
    icon: "Warehouse",
    title: "Distribution & Handling Support",
    description:
      "Pick-and-pack and loading support tied directly into our warehousing and distribution jobs.",
    image: "/images/fleet/warehouse-distribution.jpg",
    imageAlt: "Warehouse interior with a forklift moving palletized goods",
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
