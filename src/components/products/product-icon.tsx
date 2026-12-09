import {
  Award,
  BedDouble,
  Box,
  Building2,
  Crosshair,
  Flower2,
  GraduationCap,
  Globe,
  LayoutTemplate,
  Leaf,
  MessageCircle,
  Monitor,
  ShoppingCart,
  Trash2,
  Truck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "website-development": Globe,
  "point-of-sale": Monitor,
  "bulk-sms": MessageCircle,
  "loans-management": Wallet,
  "agriculture-management": Leaf,
  "property-rental": Building2,
  "nauli-transport": Truck,
  "spa-management": Flower2,
  "hotel-management": BedDouble,
  "garbage-management": Trash2,
  "e-commerce": ShoppingCart,
  "school-billing": GraduationCap,
  "awarding-platform": Award,
  "trak-field-force": Crosshair,
  "nextdoor-community": Users,
  "landing-pages": LayoutTemplate,
};

export function ProductIcon({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const Icon = icons[slug] ?? Box;
  return <Icon className={className} aria-hidden />;
}
