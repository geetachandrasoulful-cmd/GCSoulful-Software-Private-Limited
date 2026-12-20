import {
  Users,
  Code,
  Sparkles,
  Shield,
  Cloud,
  Workflow,
  Landmark,
  Heart,
  ShoppingBag,
  Factory,
  Radio,
  Layers,
  Truck,
  Zap,
  Search,
  Cpu,
  Globe,
  BadgeCheck,
  UserPlus,
  Calendar,
  Repeat,
  Building2,
  Settings,
  Target,
  Compass,
  LayoutGrid,
  Server,
  Database,
  Briefcase,
  Handshake,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  users: Users,
  code: Code,
  sparkles: Sparkles,
  shield: Shield,
  cloud: Cloud,
  workflow: Workflow,
  landmark: Landmark,
  heart: Heart,
  shopping: ShoppingBag,
  factory: Factory,
  radio: Radio,
  layers: Layers,
  truck: Truck,
  zap: Zap,
  search: Search,
  cpu: Cpu,
  globe: Globe,
  badge: BadgeCheck,
  "user-plus": UserPlus,
  calendar: Calendar,
  repeat: Repeat,
  building: Building2,
  settings: Settings,
  target: Target,
  compass: Compass,
  layout: LayoutGrid,
  server: Server,
  database: Database,
  briefcase: Briefcase,
  handshake: Handshake,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.6,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Component = iconMap[name] ?? Sparkles;
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.44v6.3ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.11 20.45H3.55V9h3.56v11.45Z" />
    </svg>
  );
}
