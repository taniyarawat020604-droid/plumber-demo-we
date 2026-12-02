// Central, editable business configuration.
// Replace these values with the client's real business details before launch.

export const business = {
  name: "FlowCraft Plumbing",
  shortName: "FlowCraft",
  phoneDisplay: "+1 (212) 555-0184",
  phoneHref: "tel:+12125550184",
  email: "hello@flowcraftplumbing.com",
  city: "New York",
  region: "NY",
  addressLine: "Serving the Greater New York Area",
  hours: [
    { label: "Mon – Fri", value: "7:00 AM – 7:00 PM" },
    { label: "Saturday", value: "8:00 AM – 5:00 PM" },
    { label: "Sunday & Emergencies", value: "24/7" },
  ],
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
  },
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "15+", label: "Years of Experience" },
  { value: "2,500+", label: "Happy Customers" },
  { value: "24/7", label: "Emergency Support" },
  { value: "100%", label: "Workmanship Guarantee" },
];

export type Service = {
  slug: string;
  title: string;
  description: string;
  points: string[];
  image: string;
  size: "lg" | "md" | "sm";
};

export const services: Service[] = [
  {
    slug: "emergency-plumbing",
    title: "Emergency Plumbing",
    description:
      "Burst pipes and urgent leaks don't wait for business hours — neither do we. A dispatcher answers day and night.",
    points: ["24/7 emergency repairs", "Burst pipes and urgent leaks"],
    image: "service-emergency",
    size: "lg",
  },
  {
    slug: "drain-cleaning",
    title: "Drain Cleaning",
    description:
      "Slow or blocked drains cleared at the source, not just the symptom, with camera-verified results.",
    points: ["Blocked drains", "Professional drain clearing"],
    image: "service-drain",
    size: "sm",
  },
  {
    slug: "leak-detection",
    title: "Leak Detection",
    description:
      "Acoustic and thermal equipment finds hidden leaks before they become hidden damage.",
    points: ["Advanced leak identification", "Hidden pipe leak repairs"],
    image: "service-leak",
    size: "sm",
  },
  {
    slug: "water-heater-services",
    title: "Water Heater Services",
    description:
      "From tankless conversions to same-day repairs, hot water you can rely on every morning.",
    points: ["Installation", "Repairs and maintenance"],
    image: "service-water-heater",
    size: "md",
  },
  {
    slug: "bathroom-plumbing",
    title: "Bathroom Plumbing",
    description:
      "Full bathroom installs and fixture upgrades, finished to a standard you'd expect from a renovation crew.",
    points: ["Bathroom installations", "Fixtures and pipework"],
    image: "service-bathroom",
    size: "md",
  },
  {
    slug: "pipe-repair-installation",
    title: "Pipe Repair & Installation",
    description:
      "Aging and damaged lines replaced with durable materials built for the next thirty years, not the next three.",
    points: ["Pipe replacement", "New plumbing installations"],
    image: "service-pipe",
    size: "sm",
  },
];

export const whyChooseUs = [
  {
    title: "Qualified & Experienced Professionals",
    description:
      "Every technician is trained, background-checked, and held to the same standard of work.",
  },
  {
    title: "Upfront, Transparent Pricing",
    description:
      "You approve the price before any work begins — no surprises on the invoice.",
  },
  {
    title: "Fast Response Times",
    description:
      "Local crews positioned across the service area mean a shorter wait for your appointment.",
  },
  {
    title: "Guaranteed Workmanship",
    description:
      "If something isn't right, we come back and make it right at no extra cost.",
  },
];

export const testimonials = [
  {
    quote:
      "They found a slow leak under our kitchen floor that two other companies missed. Honest about what it would cost before they touched anything.",
    name: "Daniel Ortiz",
    location: "Brooklyn, NY",
  },
  {
    quote:
      "Called at 11pm with a burst pipe and someone was at the door in under an hour. Calm, tidy, and clearly knew what they were doing.",
    name: "Priya Nandakumar",
    location: "Astoria, NY",
  },
  {
    quote:
      "Replaced our water heater in a single afternoon and left the utility closet cleaner than they found it. Will use them for every job from now on.",
    name: "Marcus Webb",
    location: "Jersey City, NJ",
  },
];

export const serviceAreas = [
  "Upper East Side",
  "Williamsburg",
  "Astoria",
  "Park Slope",
  "Long Island City",
];

export const faqs = [
  {
    question: "Do you offer 24/7 emergency plumbing?",
    answer:
      "Yes. Our on-call team takes emergency calls around the clock, including nights, weekends, and holidays.",
  },
  {
    question: "How quickly can a plumber arrive?",
    answer:
      "For emergencies, most customers see a plumber within 60–90 minutes. Standard appointments are typically scheduled within 24–48 hours.",
  },
  {
    question: "Do you provide free estimates?",
    answer:
      "Yes, we provide a free, no-obligation estimate for all non-emergency work before anything begins.",
  },
  {
    question: "Are your plumbers licensed and insured?",
    answer:
      "This is a demo website — licensing and insurance details shown here are placeholders and must be verified and replaced with the real business's credentials before launch.",
  },
  {
    question: "What areas do you cover?",
    answer:
      "We currently list five example New York neighborhoods on this demo site. Give us a call and we'll confirm whether your address falls within the service area.",
  },
  {
    question: "Do you offer warranties on your work?",
    answer:
      "Workmanship guarantee terms shown on this demo are illustrative. Final warranty language should be confirmed with the business before publishing.",
  },
];
