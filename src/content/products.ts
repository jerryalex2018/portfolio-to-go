import type { Product } from "@/schemas/product";

export const products: Product[] = [
  {
    slug: "website-development",
    name: "Website Development",
    category: "web",
    summary:
      "Responsive websites for businesses, brands, blogs, and personal portfolios.",
    problem:
      "A business or brand without a good website is easy to miss online.",
    audience:
      "Businesses, brands, bloggers and individuals who want a portfolio.",
    features: [
      "Basic, business, portfolio, blog and corporate websites",
      "Responsive layouts that work on phones and desktops",
    ],
  },
  {
    slug: "point-of-sale",
    name: "Point of Sale",
    category: "business",
    summary:
      "Manage sales, stock, and daily transactions from a single point of sale.",
    problem:
      "Sales written in notebooks and stock counted by memory make it hard for owners to know what sold and what is running out.",
    audience: "Shops, kiosks, restaurants and other small retailers.",
    features: [
      "Record sales at the counter",
      "Track stock as items sell",
      "See daily transaction totals",
    ],
  },
  {
    slug: "bulk-sms",
    name: "Bulk SMS Platform",
    category: "business",
    summary:
      "Reach customers at scale with broadcasts, reminders, and updates.",
    problem:
      "Messaging customers one by one is slow, and important reminders get missed.",
    audience:
      "Businesses, schools and organizations that need to reach many people at once.",
    features: ["Send broadcasts to large groups", "Send reminders and updates"],
  },
  {
    slug: "loans-management",
    name: "Loans Management",
    category: "business",
    summary:
      "Track borrowers, loan disbursements, repayment schedules, and balances.",
    problem:
      "Keeping track of who borrowed, what was paid and what is still owed gets harder as the number of borrowers grows.",
    audience: "Lenders and groups that give out loans.",
    features: [
      "Keep a record of borrowers",
      "Track loan disbursements",
      "Follow repayment schedules and balances",
    ],
  },
  {
    slug: "agriculture-management",
    name: "Agriculture Management",
    category: "operations",
    summary:
      "Organize farm records and keep track of day-to-day agricultural operations.",
    problem:
      "Farm records kept loosely make it hard to see what is happening from one day to the next.",
    audience: "Farmers and agricultural operations.",
    features: [
      "Organize farm records",
      "Track day-to-day agricultural operations",
    ],
  },
  {
    slug: "property-rental",
    name: "Property & Rental",
    category: "operations",
    summary: "Keep properties, tenants, leases, and rent records in one place.",
    problem:
      "Tenant, lease and rent details spread across notebooks and messages are hard to keep straight.",
    audience: "Landlords and property managers.",
    features: [
      "Keep properties and tenants in one place",
      "Record leases",
      "Keep rent records",
    ],
  },
  {
    slug: "nauli-transport",
    name: "Nauli Transport",
    category: "operations",
    summary:
      "Coordinate vehicles, trips, and schedules for transport operations.",
    problem:
      "Coordinating vehicles, trips and schedules by phone call and memory invites mistakes.",
    audience: "Transport operators and vehicle owners.",
    features: [
      "Coordinate vehicles",
      "Organize trips",
      "Manage transport schedules",
    ],
  },
  {
    slug: "spa-management",
    name: "Spa Management",
    category: "operations",
    summary: "Organize spa appointments, services, and client records.",
    problem:
      "Appointments and client details are easy to mix up when they are tracked by hand.",
    audience: "Spas and wellness businesses.",
    features: [
      "Organize appointments",
      "Keep a list of services",
      "Keep client records",
    ],
  },
  {
    slug: "hotel-management",
    name: "Hotel Management",
    category: "operations",
    summary: "Manage reservations, room availability, and guest stays.",
    problem:
      "Without one clear record of rooms and bookings, double bookings and confusion are easy.",
    audience: "Hotels and guesthouses.",
    features: [
      "Manage reservations",
      "See room availability",
      "Keep track of guest stays",
    ],
  },
  {
    slug: "garbage-management",
    name: "Garbage Management",
    category: "operations",
    summary:
      "Coordinate waste collection schedules and keep service records organized.",
    problem:
      "Collection schedules and service records are hard to keep organized without a single system.",
    audience: "Waste collection companies and community groups.",
    features: [
      "Coordinate waste collection schedules",
      "Keep service records organized",
    ],
  },
  {
    slug: "e-commerce",
    name: "E-commerce Platform",
    category: "business",
    summary: "Showcase your catalog and manage customer orders online.",
    problem:
      "Customers cannot see what you sell, and orders end up scattered across chats and calls.",
    audience: "Sellers who want to take orders online.",
    features: ["Showcase your catalog online", "Manage customer orders"],
  },
  {
    slug: "school-billing",
    name: "School Billing",
    category: "business",
    summary:
      "Manage school fees, track payments, and see outstanding balances.",
    problem:
      "Fee records kept on paper or in scattered spreadsheets make it hard to know who has paid and who still owes.",
    audience: "Schools and school administrators.",
    features: [
      "Manage school fees",
      "Track payments as they come in",
      "See outstanding balances",
    ],
  },
  {
    slug: "awarding-platform",
    name: "Awarding Platform",
    category: "community",
    summary:
      "Bring award nominations and recognition programs together in one place.",
    problem:
      "Nominations and results scattered across forms and chats make award programs hard to run.",
    audience:
      "Organizations and communities that run awards or recognition programs.",
    features: [
      "Collect award nominations",
      "Run recognition programs in one place",
    ],
  },
  {
    slug: "trak-field-force",
    name: "Trak Field Force",
    category: "operations",
    summary:
      "Assign work and keep track of teams working away from the office.",
    problem:
      "It is hard to know what staff working away from the office are doing.",
    audience: "Organizations with teams working in the field.",
    features: [
      "Assign work to teams",
      "Keep track of teams working away from the office",
    ],
  },
  {
    slug: "nextdoor-community",
    name: "NextDoor Community",
    category: "community",
    summary:
      "Help neighbors share announcements and coordinate community activities.",
    problem: "Neighborhood announcements get lost in busy group chats.",
    audience: "Neighbors, estates and local communities.",
    features: [
      "Share announcements with neighbors",
      "Coordinate community activities",
    ],
  },
  {
    slug: "landing-pages",
    name: "Landing Pages",
    category: "web",
    summary:
      "Focused, responsive pages for a campaign, launch, or new service.",
    problem:
      "A campaign or launch with no dedicated page sends visitors to a site that is not built for that one goal.",
    audience: "Anyone running a campaign, a launch or a new service.",
    features: [
      "Focused pages built around one clear goal",
      "Responsive on phones and desktops",
    ],
  },
];
