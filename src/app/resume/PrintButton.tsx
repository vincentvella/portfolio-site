"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/Button";

export function PrintButton() {
  return (
    <Button className="gap-2" onClick={() => window.print()}>
      <Printer aria-hidden className="size-4" />
      Print or save as PDF
    </Button>
  );
}
