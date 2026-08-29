import type { ComponentType } from "react";
import {
  Building2,
  Compass,
  Eye,
  FileText,
  HardHat,
  HeartHandshake,
  Landmark,
  MapPinned,
  MessageCircleHeart,
  Scale,
  ShieldCheck,
  Sparkles,
  type LucideProps,
} from "lucide-react";

const icons: Record<string, ComponentType<LucideProps>> = {
  Building2,
  Compass,
  Eye,
  FileText,
  HardHat,
  HeartHandshake,
  Landmark,
  MapPinned,
  MessageCircleHeart,
  Scale,
  ShieldCheck,
  Sparkles,
};

export function ContentIcon({
  name,
  ...props
}: { name?: string } & LucideProps) {
  const Icon = (name && icons[name]) || ShieldCheck;
  return <Icon {...props} />;
}
