import { BookOpen, Briefcase, HeartHandshake, Scale, ShieldCheck, Users } from "lucide-react";
import type { AreaIconName } from "@/lib/areas";

export function AreaIcon({ name, className = "h-5 w-5" }: { name: AreaIconName; className?: string }) {
  switch (name) {
    case "scale":
      return <Scale className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "heart":
      return <HeartHandshake className={className} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    case "book":
      return <BookOpen className={className} aria-hidden="true" />;
  }
}
