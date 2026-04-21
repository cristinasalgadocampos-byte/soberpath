import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Sunrise } from "lucide-react";
import { useState } from "react";
import { AddAddictionModal } from "../components/AddAddictionModal";
import { AddictionCard } from "../components/AddictionCard";
import { EncouragementBanner } from "../components/EncouragementBanner";
import { RelapseModal } from "../components/RelapseModal";
import { useAddictions } from "../hooks/useAddictions";
import { useEncouragement } from "../hooks/useEncouragement";
import type { Addiction } from "../types";
import { streakDaysFromStart } from "../types";

function DashboardSkeleton() {
  return (
    <div className="space-y-4" data-ocid="dashboard.loading_state">
      <Skeleton className="h-16 w-full rounded-2xl" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-56 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 text-center space-y-5"
      data-ocid="dashboard.empty_state"
    >
      <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center">
        <Sunrise className="w-8 h-8 text-primary" aria-hidden="true" />
      </div>
      <div className="space-y-2 max-w-xs">
        <h2 className="font-display text-xl font-semibold text-foreground">
          Your journey starts here
        </h2>
        <p className="text-sm text-muted-foreground font-body leading-relaxed">
          Add the habits you're working to overcome. Each one gets its own
          tracker with milestones to celebrate your progress.
        </p>
      </div>
      <Button
        onClick={onAdd}
        className="gap-2"
        data-ocid="dashboard.add_first_button"
      >
        <Plus className="w-4 h-4" aria-hidden="true" />
        Add Your First Tracker
      </Button>
    </div>
  );
}

export function DashboardPage() {
  const { data: addictions, isLoading } = useAddictions();
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [relapseTarget, setRelapseTarget] = useState<Addiction | null>(null);

  // Compute the best current streak across all addictions for encouragement
  const bestDays =
    addictions && addictions.length > 0
      ? Math.max(...addictions.map((a) => streakDaysFromStart(a.streakStart)))
      : 0;

  // Check if any relapse was logged recently (within last 24h) by comparing streakStart
  const hasRecentRelapse =
    addictions?.some((a) => {
      const daysSinceStart = streakDaysFromStart(a.streakStart);
      return daysSinceStart === 0 && a.totalRelapses > 0n;
    }) ?? false;

  const message = useEncouragement(bestDays, hasRecentRelapse);

  return (
    <div className="space-y-6" data-ocid="dashboard.page">
      {/* Encouragement banner */}
      {(addictions?.length ?? 0) > 0 && (
        <EncouragementBanner
          message={message}
          isRelapse={hasRecentRelapse}
          data-ocid="dashboard.encouragement"
        />
      )}

      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            My Trackers
          </h1>
          {addictions && addictions.length > 0 && (
            <p className="text-sm text-muted-foreground font-body mt-0.5">
              {addictions.length} journey{addictions.length !== 1 ? "s" : ""} in
              progress
            </p>
          )}
        </div>
        <Button
          onClick={() => setAddModalOpen(true)}
          className="gap-2 shrink-0"
          data-ocid="dashboard.add_button"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Add Tracker</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>

      {/* Content */}
      {isLoading ? (
        <DashboardSkeleton />
      ) : !addictions || addictions.length === 0 ? (
        <EmptyState onAdd={() => setAddModalOpen(true)} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {addictions.map((addiction, i) => (
            <AddictionCard
              key={addiction.id.toString()}
              addiction={addiction}
              index={i + 1}
              onRelapse={(a) => setRelapseTarget(a)}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <AddAddictionModal open={addModalOpen} onOpenChange={setAddModalOpen} />

      <RelapseModal
        open={relapseTarget !== null}
        onOpenChange={(open) => {
          if (!open) setRelapseTarget(null);
        }}
        addictionId={relapseTarget?.id ?? null}
        addictionName={relapseTarget?.name ?? ""}
        currentDays={
          relapseTarget ? streakDaysFromStart(relapseTarget.streakStart) : 0
        }
      />
    </div>
  );
}
