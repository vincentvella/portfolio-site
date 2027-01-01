"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { cn } from "@/lib/classname";

export type HeaderLinkProps = {
  text: string;
  link: string;
};

export const HeaderText: React.FC<HeaderLinkProps> = ({ text, link }) => {
  const pathname = usePathname();
  const isSelected = useMemo(() => {
    const segments = pathname.split("/").filter(Boolean);
    const linkSegments = link.split("/").filter(Boolean);
    if (segments.length === 0 && linkSegments.length === 0) return true;
    return segments.some((segment) => linkSegments.includes(segment));
  }, [pathname, link]);

  return (
    <Link
      href={link}
      aria-current={isSelected ? "page" : undefined}
      className={cn(
        "neo-border neo-shadow neo-press focus-visible:ring-ring relative inline-flex h-10 items-center justify-center rounded-md max-[374px]:px-1.5 max-[374px]:text-xs px-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:px-4",
        isSelected
          ? "bg-primary text-primary-foreground"
          : "bg-card text-foreground hover:bg-muted",
      )}
    >
      {text}
    </Link>
  );
};
