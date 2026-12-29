export const siteName = "GripAid Roadside Assistance";
export const siteTagline = "We come to you. Fast, clear, professional mobile roadside help.";
export const supportPhoneDisplay = "(307) 555-0133";
export const supportPhoneHref = "tel:+13075550133";
export const supportEmail = "help@gripaidroadside.com";
export const supportEmailHref = "mailto:help@gripaidroadside.com";
export const supportHours = "24/7 emergency dispatch";
export const coverageLine = "Nationwide coverage for city streets, neighborhoods, and highways.";

export const imageLibrary = {
  heroPrimary: "/images/brand/hero-roadside.jpg",
  heroSecondary: "/images/brand/family-travel.jpg",
  aboutTeam: "/images/brand/about-team.jpg",
  brandedVan: "/images/brand/branded-van.jpg",
  flatTire: "/images/brand/service-flat-tire.jpg",
  jumpStart: "/images/brand/service-jump-start.jpg",
  punctureService: "/images/brand/service-puncture.jpg",
  lockout: "/images/brand/service-lockout.jpg",
  towing: "/images/brand/service-towing.jpg",
  driverCall: "/images/brand/driver-call.jpg",
  roadsideRepair: "/images/brand/service-repairs.jpg",
  tireTools: "/images/brand/service-puncture.jpg",
  fleetNight: "/images/brand/fleet-night.jpg",
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Coverage", href: "/projects" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export type PublicRoute = {
  path: string;
  title: string;
  description: string;
};

export const publicRoutes: PublicRoute[] = [
  {
    path: "/",
    title: "24/7 Roadside Assistance | GripAid",
    description:
      "GripAid comes to you with fast mobile roadside assistance, towing, jump starts, flat tire help, lockout service, and puncture service.",
  },
  {
    path: "/home-2",
    title: "Emergency Mobile Roadside Help | GripAid",
    description:
      "Request urgent roadside assistance from GripAid and get mobile help dispatched to your location.",
  },
  {
    path: "/about",
    title: "About Our Mobile Roadside Assistance Team | GripAid",
    description:
      "Learn how GripAid dispatches experienced roadside technicians to drivers who need fast, professional help wherever they are.",
  },
  {
    path: "/services",
    title: "Roadside Assistance Services | GripAid",
    description:
      "Browse GripAid roadside assistance services including flat tire changes, jump starts, puncture service, lockout help, towing, and minor repairs.",
  },
  {
    path: "/services/details",
    title: "On-Site Breakdown Help And Towing | GripAid",
    description:
      "See how GripAid handles mobile breakdown support, roadside diagnostics, safe towing, and emergency vehicle recovery.",
  },
  {
    path: "/projects",
    title: "Coverage Areas And Assistance Scenarios | GripAid",
    description:
      "Explore the roadside situations GripAid handles for commuters, families, fleets, and highway drivers who need urgent mobile support.",
  },
  {
    path: "/projects/details",
    title: "Emergency Towing And Vehicle Recovery | GripAid",
    description:
      "Understand how GripAid safely manages towing, recovery coordination, and transport when your vehicle cannot be repaired on site.",
  },
  {
    path: "/blog",
    title: "Roadside Safety Tips And Breakdown Advice | GripAid",
    description:
      "Read practical roadside assistance articles about breakdown safety, tire issues, battery failure, towing, and emergency driver support.",
  },
  {
    path: "/blog/details",
    title: "What To Do When Your Car Breaks Down | GripAid",
    description:
      "Follow GripAid's step-by-step roadside breakdown guide so you can stay safe and get help dispatched quickly.",
  },
  {
    path: "/team",
    title: "Roadside Response Specialists | GripAid",
    description:
      "Meet the roadside response roles behind GripAid, from dispatch coordinators to technicians and towing operators.",
  },
  {
    path: "/team/details",
    title: "Driver Support FAQ | GripAid",
    description:
      "Find answers to common roadside assistance questions about response times, towing, lockouts, puncture service, and coverage.",
  },
  {
    path: "/contact",
    title: "Request Roadside Assistance | GripAid",
    description:
      "Contact GripAid to request roadside assistance, towing, jump starts, lockout service, puncture service, or general support.",
  },
  {
    path: "/search",
    title: "Search GripAid Content | GripAid",
    description:
      "Search GripAid service pages, roadside safety articles, and support content for the help you need.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | GripAid",
    description: "How GripAid handles contact details and roadside assistance requests.",
  },
  {
    path: "/terms",
    title: "Terms Of Service | GripAid",
    description: "Terms for using the GripAid website and requesting roadside assistance.",
  },
];

export function getRoute(path: string) {
  return publicRoutes.find((route) => route.path === path);
}

export const siteKeywords = [
  "roadside assistance",
  "emergency roadside assistance",
  "mobile roadside assistance",
  "flat tire service",
  "battery jump start",
  "puncture service",
  "car lockout service",
  "emergency towing",
  "vehicle breakdown help",
  "24/7 roadside assistance",
  "roadside technician",
  "mobile towing service",
];

export type ServiceItem = {
  id: string;
  title: string;
  short: string;
  detail: string;
  image: string;
  icon: string;
};

export const services: ServiceItem[] = [
  {
    id: "flat-tire-assistance",
    title: "Flat Tire",
    short: "A technician comes to your vehicle, fits your spare when available, and helps you get moving again.",
    detail:
      "From parking lots to highway shoulders, we dispatch mobile tire assistance directly to your location. We inspect the wheel, replace the damaged tire with your spare if available, and confirm your vehicle is safe to continue.",
    image: imageLibrary.flatTire,
    icon: "fa-solid fa-life-ring",
  },
  {
    id: "battery-jump-start",
    title: "Jump Start",
    short: "Dead battery? We arrive with the right equipment so you can restart without waiting for a shop.",
    detail:
      "When your battery dies unexpectedly, a roadside technician arrives with professional jump equipment, checks for common causes, and helps you get back on the road quickly.",
    image: imageLibrary.jumpStart,
    icon: "fa-solid fa-car-battery",
  },
  {
    id: "puncture-service",
    title: "Puncture",
    short: "Mobile help for punctures, tire damage, spare installation, and a clear next step.",
    detail:
      "There is no need to leave your car or walk for help. We send puncture support to your location, inspect the damage, install your spare when available, and help you continue safely.",
    image: imageLibrary.punctureService,
    icon: "fa-solid fa-screwdriver-wrench",
  },
  {
    id: "vehicle-lockout",
    title: "Lockout",
    short: "Keys locked inside? We help you regain access carefully and quickly.",
    detail:
      "Our lockout assistance focuses on safe entry and fast dispatch. We respond to drivers who need immediate help opening a locked car so they can continue without unnecessary damage or delay.",
    image: imageLibrary.lockout,
    icon: "fa-solid fa-key",
  },
  {
    id: "emergency-towing",
    title: "Towing",
    short: "If the issue cannot be fixed on site, we tow safely to home, a shop, or a dealership.",
    detail:
      "Some breakdowns need more than roadside repair. When that happens, we tow the vehicle carefully to your preferred destination and keep the process simple from dispatch through drop-off.",
    image: imageLibrary.towing,
    icon: "fa-solid fa-truck-pickup",
  },
  {
    id: "minor-roadside-repairs",
    title: "Minor Repairs",
    short: "Loose terminals, small hose issues, and basic adjustments can often be fixed on the spot.",
    detail:
      "Our mobile technicians handle the problems that strand drivers but do not always require a full shop visit. We troubleshoot quickly and complete practical roadside fixes whenever the issue can be resolved safely at your location.",
    image: imageLibrary.roadsideRepair,
    icon: "fa-solid fa-wrench",
  },
];

export const trustPoints = [
  {
    title: "We come to you",
    copy: "Stay with the vehicle if it is safe. A technician is dispatched to your exact location.",
    icon: "fa-solid fa-location-dot",
  },
  {
    title: "Fast response",
    copy: "Dispatch is built for urgent roadside moments, with clear updates while help is on the way.",
    icon: "fa-solid fa-bolt",
  },
  {
    title: "24/7 support",
    copy: "Breakdowns do not wait for business hours. Call day or night and we will start the response.",
    icon: "fa-solid fa-clock",
  },
  {
    title: "Certified technicians",
    copy: "Experienced roadside professionals arrive with the right tools and a calm, practical approach.",
    icon: "fa-solid fa-user-shield",
  },
  {
    title: "Clear next steps",
    copy: "If the vehicle cannot be repaired roadside, we explain the options and move it safely.",
    icon: "fa-solid fa-route",
  },
  {
    title: "Nationwide coverage",
    copy: "City streets, neighborhoods, and highways. Share your location and we coordinate the nearest help.",
    icon: "fa-solid fa-map-location-dot",
  },
];

export const processSteps = [
  {
    title: "Call or request help",
    copy: "Tell dispatch what happened. Stay as calm as you can — we will guide the next step.",
    icon: "fa-solid fa-phone",
  },
  {
    title: "Share your location",
    copy: "Send a pin, address, or landmark so the technician can find you without delay.",
    icon: "fa-solid fa-location-crosshairs",
  },
  {
    title: "Technician dispatched",
    copy: "Help is on the way. We confirm the service and keep you updated until arrival.",
    icon: "fa-solid fa-truck-pickup",
  },
  {
    title: "Back on the road",
    copy: "We fix what can be handled roadside, or tow you safely if that is the better option.",
    icon: "fa-solid fa-shield-check",
  },
];

export const processHighlights = [
  {
    title: "24/7 Support",
    copy: "Always here for you",
    icon: "fa-solid fa-shield-check",
  },
  {
    title: "Fast Response",
    copy: "Quick arrival, every time",
    icon: "fa-solid fa-clock",
  },
  {
    title: "Certified Techs",
    copy: "Professionals you can trust",
    icon: "fa-solid fa-user-shield",
  },
  {
    title: "Nationwide",
    copy: "Help wherever you stop",
    icon: "fa-solid fa-globe",
  },
];

export const heroBadges = [
  { label: "24/7", detail: "Always on call", icon: "fa-solid fa-clock" },
  { label: "Fast Response", detail: "Help dispatched quickly", icon: "fa-solid fa-bolt" },
  { label: "Nationwide", detail: "City, highway, neighborhood", icon: "fa-solid fa-globe" },
  { label: "Certified Techs", detail: "Trained roadside pros", icon: "fa-solid fa-user-shield" },
];

export const stats = [
  { value: "24/7", label: "Dispatch", icon: "fa-solid fa-clock" },
  { value: "30 min", label: "Typical response goal", icon: "fa-solid fa-bolt" },
  { value: "6", label: "Core roadside services", icon: "fa-solid fa-screwdriver-wrench" },
];

export const faqs = [
  {
    question: "How quickly can you arrive?",
    answer:
      "Response time depends on traffic, weather, and your location. Dispatch is built to send help quickly and keep you updated while the technician is on the way. Our typical response goal is about 30 minutes in covered areas.",
  },
  {
    question: "What areas do you cover?",
    answer:
      "GripAid provides nationwide mobile roadside assistance across city streets, residential areas, business districts, and highways. Share your location and we will confirm coverage for your exact spot.",
  },
  {
    question: "Do you provide towing?",
    answer:
      "Yes. If your vehicle cannot be safely repaired on site, we can tow it to your home, a nearby repair shop, a preferred garage, or a dealership.",
  },
  {
    question: "Can you unlock my vehicle?",
    answer:
      "Yes. Our lockout service helps drivers regain access quickly and carefully when keys are locked inside the car.",
  },
  {
    question: "Are you available 24/7?",
    answer:
      "Yes. Roadside emergencies happen at any hour. Dispatch is available 24/7 for jump starts, tire help, lockouts, towing, and related calls.",
  },
  {
    question: "How do I request assistance?",
    answer:
      "Call the emergency line or use Request Help. Share your location, the vehicle issue, and any safety concerns so the right technician can be dispatched.",
  },
];

export const testimonials = [
  {
    name: "Amanda R.",
    role: "Late-night battery assist",
    rating: 5,
    quote:
      "I never had to leave my car. GripAid stayed clear on the phone, sent help fast, and had me driving again without the stress of finding a shop.",
  },
  {
    name: "Jason M.",
    role: "Highway flat tire call",
    rating: 5,
    quote:
      "The technician came directly to the shoulder where I was stranded, changed the tire safely, and got me back on schedule.",
  },
  {
    name: "Priya S.",
    role: "Puncture service request",
    rating: 5,
    quote:
      "The whole experience felt calm and professional. I shared my location, they came to me, and I was moving again much faster than I expected.",
  },
];

export const coverageScenarios = [
  {
    title: "Commuter",
    copy: "Fast help when the car will not start on the way to work, school, or an appointment.",
    image: imageLibrary.driverCall,
  },
  {
    title: "Highway",
    copy: "Emergency support for vehicles stranded on shoulders, ramps, and busy roadside lanes.",
    image: imageLibrary.heroPrimary,
  },
  {
    title: "Neighborhood",
    copy: "Mobile service for homes, apartment complexes, and local parking areas.",
    image: imageLibrary.aboutTeam,
  },
  {
    title: "Family Travel",
    copy: "Reliable roadside help when travel plans are interrupted by a tire, battery, or lockout.",
    image: imageLibrary.heroSecondary,
  },
  {
    title: "Fleet",
    copy: "Professional dispatch for light commercial vehicles that need quick roadside recovery.",
    image: imageLibrary.fleetNight,
  },
  {
    title: "After-Hours",
    copy: "Urgent dispatch for drivers who need a trustworthy mobile response after dark.",
    image: imageLibrary.brandedVan,
  },
];

export const teamRoles = [
  {
    title: "Dispatch Coordinators",
    copy: "The first voice drivers hear. They collect the situation details, confirm the location, and send the right unit quickly.",
    icon: "fa-solid fa-headset",
  },
  {
    title: "Roadside Technicians",
    copy: "Hands-on specialists who handle jump starts, tire changes, lockouts, puncture service, and practical roadside troubleshooting.",
    icon: "fa-solid fa-wrench",
  },
  {
    title: "Towing Operators",
    copy: "Recovery professionals who transport vehicles safely when roadside repair is not the right solution.",
    icon: "fa-solid fa-truck",
  },
  {
    title: "Customer Support",
    copy: "A service-focused layer that keeps communication clear before, during, and after assistance is dispatched.",
    icon: "fa-solid fa-comments",
  },
];

export const blogArticles = [
  {
    title: "What To Do First When Your Car Breaks Down",
    excerpt:
      "A simple roadside safety checklist for staying visible, staying calm, and getting help to your location quickly.",
    image: imageLibrary.driverCall,
    category: "Breakdown Safety",
    date: "Roadside Guide",
    readTime: "5 min read",
  },
  {
    title: "How To Handle A Flat Tire Without Adding Risk",
    excerpt:
      "Know when to stay in the vehicle, when to move to a safer spot, and when it is better to call a mobile technician.",
    image: imageLibrary.flatTire,
    category: "Flat Tire Service",
    date: "Driver Tips",
    readTime: "4 min read",
  },
  {
    title: "Battery Failure Signs Every Driver Should Know",
    excerpt:
      "Learn the warning signs of a weak battery so you can request a jump start before the vehicle leaves you stranded.",
    image: imageLibrary.jumpStart,
    category: "Battery Help",
    date: "Vehicle Care",
    readTime: "4 min read",
  },
  {
    title: "When Towing Is Smarter Than A Temporary Fix",
    excerpt:
      "Some problems look minor but should not be driven on. Here is how to recognize when safe towing is the better choice.",
    image: imageLibrary.towing,
    category: "Emergency Towing",
    date: "Support Advice",
    readTime: "6 min read",
  },
];

export const serviceChecklist = [
  "Share your exact location and nearby landmarks.",
  "Tell us whether the issue is a tire, battery, puncture, lockout, or mechanical problem.",
  "Let dispatch know if you are in a high-traffic or unsafe area.",
  "Stay with the vehicle only when it is safe to do so.",
  "Keep your phone nearby so the technician can reach you if needed.",
];

export const companyPromises = [
  "Mobile roadside support that comes to the vehicle",
  "Clear dispatch communication from the first call",
  "Honest recommendations with no unnecessary confusion",
  "A calm, professional response built for urgent decisions",
];

export const coverageAreas = [
  "City streets",
  "Residential neighborhoods",
  "Interstate highways",
  "Airports and travel corridors",
  "Workplaces and fleets",
  "After-hours callouts",
];
