export const site = {
  brand: "AAAM Associates",
  shortName: "AAAM",
  tagline: "Solutions & trusted partner for all your insurance needs.",
  description:
    "Agent & Portal Office for LIC and National Insurance Company Limited — plus RTO services, travel booking, documentation, and land & construction support, all from one office in Kechery.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "k_maninair@hotmail.com",
  emailSecondary: "kmaninair1970@gmail.com",
  phone: "80862 17684",
  phoneHref: "+918086217684",
  address: "Ground Floor, Al-Madeena Shopping Complex, Kunnamkulam Road, Kechery – 680501, Thrissur, Kerala",
  agent: {
    name: "K. Manikandan",
    role: "Agent & Proprietor",
  },
  hours: [
    { day: "Monday – Saturday", time: "9:00 AM – 6:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const partners = [
  {
    name: "Life Insurance Corporation of India (LIC)",
    note: "Agent & Portal Office",
  },
  {
    name: "National Insurance Company Limited",
    note: "Agent & Portal Office",
  },
] as const;

export const differentiators = [
  {
    title: "Official LIC & National Insurance agent",
    description:
      "Policies backed by two trusted national insurers, arranged directly — not resold through a middleman.",
  },
  {
    title: "More than insurance",
    description:
      "RTO services, travel booking, documentation, and land support — the everyday paperwork handled under one roof.",
  },
  {
    title: "One person, one point of contact",
    description:
      "You work directly with K. Manikandan from the first question to the final paperwork — no call centre, no rotating staff.",
  },
  {
    title: "Local, in Kechery",
    description:
      "A walk-in office on Kunnamkulam Road — easy to reach, easy to sit down and talk through your options.",
  },
] as const;

export const serviceCategories = [
  {
    slug: "insurance",
    title: "Insurance",
    description: "Cover for what matters most, backed by LIC and National Insurance Company Limited.",
    services: [
      { name: "Vehicle Insurance", description: "Two-wheeler, car, and commercial vehicle cover." },
      { name: "Medical (Health) Insurance", description: "Individual and family health insurance plans." },
      { name: "Personal Accident Insurance", description: "Cover against accidental injury and disability." },
      { name: "Life Insurance", description: "LIC life insurance and savings-linked plans." },
    ],
  },
  {
    slug: "investments",
    title: "Investments",
    description: "Grow your savings alongside your insurance planning.",
    services: [
      { name: "Mutual Funds", description: "Guidance on fund selection suited to your goals." },
      { name: "SIPs", description: "Systematic Investment Plans for disciplined, long-term saving." },
    ],
  },
  {
    slug: "government-rto",
    title: "Government & RTO Services",
    description: "The paperwork handled for you, start to finish.",
    services: [
      { name: "RTO Tax Payment & Services", description: "Vehicle tax payment and related RTO formalities." },
      { name: "Online Applications", description: "Government and other online form submissions." },
    ],
  },
  {
    slug: "travel",
    title: "Travel Booking",
    description: "Tickets booked while you wait.",
    services: [
      { name: "Train & Airline Ticket Booking", description: "Domestic train and flight reservations." },
    ],
  },
  {
    slug: "documentation",
    title: "Documentation Services",
    description: "Everyday paperwork, drafted and printed properly.",
    services: [
      { name: "Rental & Sales Deed Preparation", description: "Drafting for rental agreements and sale deeds." },
      { name: "Photostat & Printing", description: "Photocopying, printing, and document scanning." },
    ],
  },
  {
    slug: "land-construction",
    title: "Land & Construction",
    description: "Support for property and building work.",
    services: [
      { name: "Land Survey & Building Construction", description: "Survey services and support coordinating construction work." },
    ],
  },
] as const;

export const faqs = [
  {
    question: "Which insurance policies can you help me with?",
    answer:
      "Vehicle, health, personal accident, and life insurance — issued through LIC and National Insurance Company Limited.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "Walk-ins are welcome during office hours. For RTO or documentation work, call ahead so the right paperwork is ready when you arrive.",
  },
  {
    question: "Can you help with things beyond insurance?",
    answer:
      "Yes — RTO tax payments, online applications, train and airline ticket booking, rental and sale deed preparation, photostat and printing, and land survey or building construction support.",
  },
  {
    question: "How do I start a new policy or claim?",
    answer: "Call or visit the office and K. Manikandan will walk you through the paperwork directly, start to finish.",
  },
] as const;

export const aboutContent = {
  intro:
    "AAAM Associates is run by K. Manikandan as a single, local point of contact for insurance and the everyday paperwork that comes with it — from a first policy to a land survey.",
  approach: [
    {
      title: "Insurance you can walk in and ask about",
      description: "Plans explained in person, not just quoted over the phone.",
    },
    {
      title: "Backed by national insurers",
      description: "Agent & Portal Office status with LIC and National Insurance Company Limited.",
    },
    {
      title: "One office, many errands",
      description: "RTO payments, ticket booking, and document work handled alongside your policy.",
    },
  ],
};
