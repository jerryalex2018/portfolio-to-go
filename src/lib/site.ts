export const siteConfig = {
  name: "Ian Teka",
  brand: "GigCodeAfrica",
  role: "Software Developer & Founder",
  tagline: "Building Africa's digital future.",
  description:
    "Software developer and founder of GigCodeAfrica. I build practical software for the businesses and communities moving Africa forward.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hello@example.com", // TODO: replace with the real address
  phone: "+254 799 220 321",
  location: "Kenya",
} as const;