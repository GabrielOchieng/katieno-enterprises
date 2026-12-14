import {
  Handshake,
  MapPinned,
  MessageCircle,
  PackageCheck,
  Settings2,
  ShieldCheck,
  Target,
  Truck,
  Warehouse,
  Container,
  type LucideIcon,
} from "lucide-react";

export const iconMap = {
  Truck,
  PackageCheck,
  Warehouse,
  Container,
  MapPinned,
  Handshake,
  ShieldCheck,
  Target,
  MessageCircle,
  Settings2,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;
