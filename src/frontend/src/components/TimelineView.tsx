import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, getMilestoneDisplay, nsToDate } from "../types";
import type { TimelineEvent } from "../types";

interface TimelineViewProps {
  events: TimelineEvent[] | undefined;
  isLoading: boolean;
}

function EventIcon({ kind }: { kind: TimelineEvent["kind"] }) {
  if (kind.__kind__ === "start") {
    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-lg text-primary-foreground elevation-soft">
        <span aria-hidden="true">🌅</span>
      </div>
    );
  }
  if (kind.__kind__ === "relapse") {
    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-destructive/15 text-lg">
        <span aria-hidden="true">💙</span>
      </div>
    );
  }
  if (kind.__kind__ === "milestone") {
    const milestone = getMilestoneDisplay(kind.milestone);
    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/20 text-lg milestone-glow animate-pulse-glow">
        <span aria-hidden="true">{milestone.icon}</span>
      </div>
    );
  }
  return null;
}

function EventLabel({ kind }: { kind: TimelineEvent["kind"] }) {
  if (kind.__kind__ === "start") {
    return (
      <div>
        <p className="font-display font-semibold text-foreground">
          Journey began
        </p>
        <p className="text-sm text-muted-foreground">
          Your first step toward freedom
        </p>
      </div>
    );
  }
  if (kind.__kind__ === "relapse") {
    const note = kind.relapse;
    return (
      <div>
        <div className="flex items-center gap-2">
          <p className="font-semibold text-foreground">Relapse logged</p>
          <Badge
            variant="outline"
            className="border-destructive/40 text-destructive text-xs"
          >
            Reset
          </Badge>
        </div>
        {note && (
          <p className="mt-0.5 text-sm italic text-muted-foreground">
            "{note}"
          </p>
        )}
        {!note && (
          <p className="text-sm text-muted-foreground">
            You came back — that takes courage.
          </p>
        )}
      </div>
    );
  }
  if (kind.__kind__ === "milestone") {
    const milestone = getMilestoneDisplay(kind.milestone);
    return (
      <div>
        <div className="flex items-center gap-2">
          <p className="font-display font-semibold text-foreground">
            {milestone.label} milestone
          </p>
          <Badge className="bg-accent/20 text-accent-foreground border-accent/40 border text-xs">
            {milestone.label}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          You've earned this — keep going!
        </p>
      </div>
    );
  }
  return null;
}

function TimelineSkeleton() {
  return (
    <div className="space-y-6" data-ocid="timeline.loading_state">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-start gap-4">
          <Skeleton className="h-10 w-10 rounded-full shrink-0" />
          <div className="flex-1 space-y-2 pt-1">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3 w-52" />
          </div>
          <Skeleton className="h-3 w-20 mt-1 shrink-0" />
        </div>
      ))}
    </div>
  );
}

export function TimelineView({ events, isLoading }: TimelineViewProps) {
  if (isLoading) return <TimelineSkeleton />;

  if (!events || events.length === 0) {
    return (
      <div
        className="flex flex-col items-center gap-3 py-16 text-center"
        data-ocid="timeline.empty_state"
      >
        <span className="text-5xl" aria-hidden="true">
          🌿
        </span>
        <p className="font-display text-lg font-semibold text-foreground">
          Your timeline is empty
        </p>
        <p className="max-w-xs text-sm text-muted-foreground">
          Once you start tracking, every milestone and chapter will appear here.
        </p>
      </div>
    );
  }

  // Sort newest first for display
  const sorted = [...events].sort((a, b) =>
    Number(b.occurredAt - a.occurredAt),
  );

  return (
    <ol
      className="relative space-y-0"
      data-ocid="timeline.list"
      aria-label="Sobriety timeline"
    >
      {sorted.map((event, idx) => {
        const date = nsToDate(event.occurredAt);
        const isLast = idx === sorted.length - 1;
        return (
          <li
            key={`${event.occurredAt}-${idx}`}
            className="relative flex gap-4 pb-8"
            data-ocid={`timeline.item.${idx + 1}`}
          >
            {/* Vertical connector line */}
            {!isLast && (
              <div
                className="absolute left-5 top-10 bottom-0 w-px bg-border/60"
                aria-hidden="true"
              />
            )}
            <EventIcon kind={event.kind} />
            <div className="flex flex-1 items-start justify-between gap-4 min-w-0">
              <div className="min-w-0 flex-1">
                <EventLabel kind={event.kind} />
              </div>
              <time
                dateTime={date.toISOString()}
                className="shrink-0 text-xs text-muted-foreground pt-1"
              >
                {formatDate(date)}
              </time>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
