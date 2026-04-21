import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { CalendarDays, ChevronRight, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import type { Addiction } from "../types";
import {
  MILESTONES,
  formatDate,
  nsToDate,
  streakDaysFromStart,
} from "../types";
import { MilestoneBadge } from "./MilestoneBadge";

interface AddictionCardProps {
  addiction: Addiction;
  index: number;
  onRelapse: (addiction: Addiction) => void;
}

export function AddictionCard({
  addiction,
  index,
  onRelapse,
}: AddictionCardProps) {
  const days = streakDaysFromStart(addiction.streakStart);
  const startDate = nsToDate(addiction.streakStart);
  const [celebrating, setCelebrating] = useState(false);

  // Detect milestone newly reached: trigger celebration animation
  useEffect(() => {
    const newMilestone = MILESTONES.some((m) => m.days === days);
    if (newMilestone) {
      setCelebrating(true);
      const t = setTimeout(() => setCelebrating(false), 5000);
      return () => clearTimeout(t);
    }
  }, [days]);

  const earnedMilestones = MILESTONES.filter((m) => days >= m.days);
  const nextMilestone = MILESTONES.find((m) => days < m.days);

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-card border border-border elevation-card transition-smooth",
        "hover:elevation-modal hover:-translate-y-0.5",
        celebrating && "ring-2 ring-accent/50",
      )}
      data-ocid={`addiction.item.${index}`}
    >
      {/* Subtle top gradient */}
      <div
        className="absolute inset-x-0 top-0 h-20 gradient-teal-subtle pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative p-5 space-y-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="font-display font-semibold text-lg text-foreground truncate leading-tight">
              {addiction.name}
            </h2>
            <div className="flex items-center gap-1.5 mt-1 text-muted-foreground text-xs font-body">
              <CalendarDays
                className="w-3.5 h-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>Since {formatDate(startDate)}</span>
            </div>
          </div>

          {celebrating && (
            <Badge
              variant="secondary"
              className="bg-accent/20 text-accent border-accent/40 text-xs font-semibold shrink-0 animate-fade-in"
            >
              🎉 Milestone!
            </Badge>
          )}
        </div>

        {/* Large day counter */}
        <div className="flex items-end gap-2">
          <span
            className="text-display-hero text-primary tabular-nums"
            aria-label={`${days} days sober`}
          >
            {days}
          </span>
          <div className="pb-2 flex flex-col">
            <span className="text-sm font-display font-semibold text-muted-foreground uppercase tracking-widest leading-none">
              days
            </span>
            <span className="text-xs text-muted-foreground font-body mt-1 leading-none">
              sober
            </span>
          </div>
        </div>

        {/* Milestone badges */}
        {MILESTONES.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {MILESTONES.map((milestone) => {
              const earned = days >= milestone.days;
              const daysUntil = earned ? undefined : milestone.days - days;
              const isCelebrating =
                celebrating &&
                earnedMilestones[earnedMilestones.length - 1]?.kind ===
                  milestone.kind;
              return (
                <MilestoneBadge
                  key={milestone.kind}
                  milestone={milestone}
                  earned={earned}
                  celebrating={isCelebrating}
                  daysUntil={daysUntil}
                />
              );
            })}
          </div>
        )}

        {/* Next milestone hint */}
        {nextMilestone && (
          <p className="text-xs text-muted-foreground font-body">
            Next:{" "}
            <span className="font-medium text-foreground">
              {nextMilestone.label}
            </span>{" "}
            in {nextMilestone.days - days} day
            {nextMilestone.days - days !== 1 ? "s" : ""}
          </p>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-1 border-t border-border/60">
          <Button
            variant="ghost"
            size="sm"
            className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5 text-xs h-8 px-3"
            onClick={() => onRelapse(addiction)}
            data-ocid={`addiction.relapse_button.${index}`}
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            Mark Relapse
          </Button>

          <Link
            to="/history/$id"
            params={{ id: addiction.id.toString() }}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-smooth font-medium"
            data-ocid={`addiction.history_link.${index}`}
          >
            History
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
