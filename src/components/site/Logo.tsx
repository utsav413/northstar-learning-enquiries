import { cn } from "@/lib/utils";

/** NORTHSTAR EDUCATION wordmark with a four-point star. Inherits text colour. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 32 32" aria-hidden className="size-8 shrink-0 text-gold">
        <path
          fill="currentColor"
          d="M16 0c.9 8.6 6.4 14.1 16 16-9.6 1.9-15.1 7.4-16 16-.9-8.6-6.4-14.1-16-16C9.6 14.1 15.1 8.6 16 0Z"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-semibold tracking-[0.2em]">
          NORTHSTAR
        </span>
        <span className="mt-1.5 text-[0.6rem] font-semibold tracking-[0.42em] opacity-70">
          EDUCATION
        </span>
      </span>
    </span>
  );
}
