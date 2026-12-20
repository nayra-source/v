import Image from "next/image";
import { APP } from "@/config/releases";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export function Logo({ size = 28, className, priority = false }: LogoProps) {
  return (
    <Image
      src="/vvc-emblem.svg"
      alt={`${APP.name} logo`}
      width={size}
      height={size}
      priority={priority}
      className={cn("shrink-0 select-none", className)}
    />
  );
}
