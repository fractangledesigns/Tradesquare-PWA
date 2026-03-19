import { cn } from "@/lib/utils";
import { BadgeCheck } from "lucide-react";

export function VerifiedIcon({ className }: { className?: string }) {
  return <BadgeCheck className={cn("h-6 w-6", className)} />;
}
