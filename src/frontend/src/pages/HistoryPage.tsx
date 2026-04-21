import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useParams, useRouter } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { StreakStatsCard } from "../components/StreakStatsCard";
import { TimelineView } from "../components/TimelineView";
import {
  useAddictions,
  useStreakStats,
  useTimeline,
} from "../hooks/useAddictions";
import type { AddictionId } from "../types";

export function HistoryPage() {
  const router = useRouter();
  const params = useParams({ from: "/history/$id" });
  const paramId = useMemo(() => {
    try {
      return BigInt(params.id);
    } catch {
      return undefined;
    }
  }, [params.id]);

  const { data: addictions, isLoading: addictionsLoading } = useAddictions();

  const [selectedId, setSelectedId] = useState<AddictionId | undefined>(
    paramId,
  );

  const resolvedId = useMemo(() => {
    if (selectedId !== undefined) return selectedId;
    if (addictions && addictions.length > 0) return addictions[0].id;
    return undefined;
  }, [selectedId, addictions]);

  const { data: stats, isLoading: statsLoading } = useStreakStats(resolvedId);
  const { data: timeline, isLoading: timelineLoading } =
    useTimeline(resolvedId);

  const selectedAddiction = useMemo(
    () => addictions?.find((a) => a.id === resolvedId),
    [addictions, resolvedId],
  );

  function handleSelect(value: string) {
    const id = BigInt(value);
    setSelectedId(id);
    router.navigate({ to: "/history/$id", params: { id: value } });
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-8 space-y-6">
        {/* Header */}
        <div className="space-y-1" data-ocid="history.page">
          <h1 className="font-display text-2xl font-bold text-foreground">
            Your Journey
          </h1>
          <p className="text-sm text-muted-foreground">
            A record of every step, every milestone, every restart.
          </p>
        </div>

        {/* Addiction selector */}
        {addictionsLoading ? (
          <Skeleton className="h-10 w-full rounded-md" />
        ) : addictions && addictions.length > 1 ? (
          <Select value={resolvedId?.toString()} onValueChange={handleSelect}>
            <SelectTrigger
              className="w-full bg-card border-border"
              data-ocid="history.addiction_select"
            >
              <SelectValue placeholder="Select addiction to view…" />
            </SelectTrigger>
            <SelectContent>
              {addictions.map((a) => (
                <SelectItem key={a.id.toString()} value={a.id.toString()}>
                  {a.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : selectedAddiction ? (
          <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-muted/60 border border-border/60">
            <span className="text-sm font-medium text-foreground">
              {selectedAddiction.name}
            </span>
          </div>
        ) : null}

        {/* Streak stats */}
        {resolvedId !== undefined && (
          <StreakStatsCard stats={stats} isLoading={statsLoading} />
        )}

        {/* Timeline */}
        <div className="bg-card rounded-xl border border-border/60 elevation-card p-5">
          <h2 className="font-display text-lg font-semibold text-foreground mb-6">
            Timeline
          </h2>
          {resolvedId === undefined && !addictionsLoading ? (
            <div
              className="text-center py-10 text-muted-foreground text-sm"
              data-ocid="history.empty_state"
            >
              <span className="text-4xl block mb-3" aria-hidden="true">
                🌱
              </span>
              <p className="font-display font-semibold text-foreground mb-1">
                No addictions tracked yet
              </p>
              <p>Head to the dashboard to add something you're working on.</p>
            </div>
          ) : (
            <TimelineView events={timeline} isLoading={timelineLoading} />
          )}
        </div>
      </div>
    </div>
  );
}
