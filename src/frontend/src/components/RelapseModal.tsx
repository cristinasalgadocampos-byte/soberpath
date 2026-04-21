import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { useLogRelapse } from "../hooks/useAddictions";
import type { AddictionId } from "../types";

interface RelapseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  addictionId: AddictionId | null;
  addictionName: string;
  currentDays: number;
}

export function RelapseModal({
  open,
  onOpenChange,
  addictionId,
  addictionName,
  currentDays,
}: RelapseModalProps) {
  const [note, setNote] = useState("");
  const logRelapse = useLogRelapse();

  const handleConfirm = async () => {
    if (!addictionId) return;

    try {
      await logRelapse.mutateAsync({
        addictionId,
        note: note.trim() ? note.trim() : undefined,
      });
      toast(
        "Relapse logged. A setback is not a defeat — you're still here, still trying.",
        {
          icon: "🌅",
          duration: 6000,
        },
      );
      setNote("");
      onOpenChange(false);
    } catch {
      toast.error("Could not log relapse. Please try again.");
    }
  };

  const handleClose = () => {
    setNote("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-sm" data-ocid="relapse.dialog">
        <DialogHeader>
          <div className="w-10 h-10 rounded-full bg-destructive/15 flex items-center justify-center mb-1">
            <span className="text-xl" aria-hidden="true">
              🌅
            </span>
          </div>
          <DialogTitle className="font-display text-xl">
            Log a Relapse
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm leading-relaxed">
            {currentDays > 0 ? (
              <>
                You've had{" "}
                <span className="font-semibold text-foreground">
                  {currentDays} day{currentDays !== 1 ? "s" : ""}
                </span>{" "}
                of progress with <em>{addictionName}</em>. That progress is real
                and it counts — even through this moment.
              </>
            ) : (
              <>
                Logging a relapse for <em>{addictionName}</em>. Every moment you
                come back is a moment of courage.
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-1.5">
          <Label htmlFor="relapse-note" className="text-sm font-medium">
            Add a note{" "}
            <span className="text-muted-foreground font-normal">
              (optional)
            </span>
          </Label>
          <Textarea
            id="relapse-note"
            placeholder="What triggered this? What can you do differently next time?"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="text-sm resize-none"
            data-ocid="relapse.textarea"
          />
          <p className="text-xs text-muted-foreground">
            Writing it down can help you learn and grow.
          </p>
        </div>

        <DialogFooter className="gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            data-ocid="relapse.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirm}
            disabled={logRelapse.isPending}
            data-ocid="relapse.confirm_button"
          >
            {logRelapse.isPending ? "Logging…" : "Log Relapse"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
