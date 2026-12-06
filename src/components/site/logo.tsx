import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-5", className)}
    >
      <path
        d="M2.5 17.5C8.5 17.5 12 8 21.5 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="16.1"
        cy="11.1"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="16.1" cy="11.1" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-[-0.015em]">
        HawkWire
      </span>
    </span>
  );
}
