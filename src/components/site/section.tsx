import type * as React from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  bordered?: boolean;
};

export function Section({ id, children, className, bordered }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative px-5 py-20 sm:px-6 md:py-28 lg:py-32",
        bordered && "border-t border-mist",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
