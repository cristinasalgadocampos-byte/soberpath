import { cn } from "@/lib/utils";
import type { MilestoneDisplay } from "../types";

interface MilestoneBadgeProps {
  milestone: MilestoneDisplay;
  earned: boolean;
  celebrating?: boolean;
  daysUntil?: number;
  className?: string;
}

export function MilestoneBadge({
  milestone,
  earned,
  celebrating = false,
  daysUntil,
  className,
}: MilestoneBadgeProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center gap-1 rounded-xl px-3 py-2.5 text-center transition-smooth",
        earned
          ? "bg-accent/15 border border-accent/40 milestone-glow"
          : "bg-muted/50 border border-border",
        celebrating && "animate-pulse-glow",
        className,
      )}
      title={
        earned
          ? `${milestone.label} milestone achieved!`
          : daysUntil !== undefined
            ? `${daysUntil} days to go`
            : undefined
      }
    >
      <span
        className={cn(
          "text-xl leading-none transition-smooth",
          earned ? "opacity-100" : "opacity-30 grayscale",
        )}
        aria-hidden="true"
      >
        {milestone.icon}
      </span>
      <span
        className={cn(
          "text-xs font-semibold font-body uppercase tracking-wide leading-none",
          earned ? "text-accent" : "text-muted-foreground",
        )}
      >
        {milestone.label}
      </span>
      {!earned && daysUntil !== undefined && (
        <span className="text-[10px] text-muted-foreground leading-none mt-0.5">
          {daysUntil}d away
        </span>
      )}
      {earned && (
        <span
          className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full flex items-center justify-center"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 10 10"
            className="w-2.5 h-2.5 fill-accent-foreground"
            aria-hidden="true"
          >
            <path
              d="M1.5 5L4 7.5L8.5 2.5"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </div>
  );
}
