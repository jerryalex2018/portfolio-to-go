export const siteConfig = {
  name: "Ian Teka",
  brand: "GigCodeAfrica",
  role: "Software Developer & Founder",
  eyebrow: "Software Developer / Founder",
  tagline: { lead: "Building Africa’s", highlight: "digital future." },
  founderTitle: "Founder & Team Lead",
  description:
    "Software developer and founder of GigCodeAfrica. I build practical software for the businesses and communities moving Africa forward.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hello@example.com", // TODO: replace with the real address
  phone: "+254 799 220 321",
  location: "Kenya",
  education: "Machakos University · Year 4",
  // Put the image in /public/images, then set e.g.
  // { src: "/images/profile.jpg", alt: "Portrait of Ian Teka" }
  photo: null as { src: string; alt: string } | null,
};
