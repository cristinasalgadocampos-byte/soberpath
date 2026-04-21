import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { StreakStats } from "../types";

interface StreakStatsCardProps {
  stats: StreakStats | null | undefined;
  isLoading: boolean;
}

interface StatItemProps {
  label: string;
  value: string | number;
  sub?: string;
  highlight?: "primary" | "accent";
}

function StatItem({ label, value, sub, highlight }: StatItemProps) {
  return (
    <div className="flex flex-col items-center gap-1 px-4 py-3 text-center">
      <span
        className={`font-display text-3xl font-bold ${highlight === "accent" ? "text-accent" : highlight === "primary" ? "text-primary" : "text-foreground"}`}
      >
        {value}
      </span>
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {sub && <span className="text-xs text-muted-foreground">{sub}</span>}
    </div>
  );
}

export function StreakStatsCard({ stats, isLoading }: StreakStatsCardProps) {
  if (isLoading) {
    return (
      <Card
        className="elevation-card border-border/60 bg-card p-4"
        data-ocid="streak_stats.loading_state"
      >
        <div className="flex divide-x divide-border/50">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex flex-1 flex-col items-center gap-2 px-4 py-3"
            >
              <Skeleton className="h-9 w-16" />
              <Skeleton className="h-3 w-20" />
            </div>
          ))}
        </div>
      </Card>
    );
  }

  if (!stats) {
    return (
      <Card
        className="elevation-soft border-border/60 bg-card p-6 text-center"
        data-ocid="streak_stats.empty_state"
      >
        <p className="text-sm text-muted-foreground">
          No stats yet — start your journey today.
        </p>
      </Card>
    );
  }

  const current = Number(stats.currentStreakDays);
  const longest = Number(stats.longestStreakDays);
  const relapses = Number(stats.totalRelapses);

  return (
    <Card
      className="elevation-card overflow-hidden border-border/60 bg-card"
      data-ocid="streak_stats.card"
    >
      <div className="gradient-teal-subtle">
        <div className="flex divide-x divide-border/50">
          <div className="flex-1">
            <StatItem
              label="Current Streak"
              value={current}
              sub={current === 1 ? "day" : "days"}
              highlight="primary"
            />
          </div>
          <div className="flex-1">
            <StatItem
              label="Longest Streak"
              value={longest}
              sub={longest === 1 ? "day" : "days"}
              highlight="accent"
            />
          </div>
          <div className="flex-1">
            <StatItem
              label="Total Relapses"
              value={relapses}
              sub={
                relapses === 0 ? "none yet!" : relapses === 1 ? "time" : "times"
              }
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
