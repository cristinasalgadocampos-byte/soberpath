import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";
import { useAddAddiction } from "../hooks/useAddictions";

const ADDICTION_SUGGESTIONS = [
  "Smoking",
  "Alcohol",
  "Vaping",
  "Sugar",
  "Social Media",
  "Gambling",
  "Caffeine",
];

interface AddAddictionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddAddictionModal({
  open,
  onOpenChange,
}: AddAddictionModalProps) {
  const [name, setName] = useState("");
  const addAddiction = useAddAddiction();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    try {
      await addAddiction.mutateAsync({ name: trimmed });
      toast.success(`"${trimmed}" tracker added! Your journey starts now.`);
      setName("");
      onOpenChange(false);
    } catch {
      toast.error("Could not add tracker. Please try again.");
    }
  };

  const handleSuggestion = (s: string) => setName(s);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm" data-ocid="add-addiction.dialog">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            Track a New Journey
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            Name what you're moving away from. Your streak starts from today.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="addiction-name" className="text-sm font-medium">
              What are you overcoming?
            </Label>
            <Input
              id="addiction-name"
              placeholder="e.g. Smoking, Alcohol…"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              data-ocid="add-addiction.input"
              className="text-base"
            />
          </div>

          {/* Quick suggestions */}
          <div className="flex flex-wrap gap-1.5">
            {ADDICTION_SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleSuggestion(s)}
                className="px-2.5 py-1 rounded-full text-xs font-body font-medium bg-muted text-muted-foreground hover:bg-primary/15 hover:text-primary transition-smooth border border-border hover:border-primary/40"
              >
                {s}
              </button>
            ))}
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              data-ocid="add-addiction.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!name.trim() || addAddiction.isPending}
              data-ocid="add-addiction.submit_button"
            >
              {addAddiction.isPending ? "Adding…" : "Start Tracking"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
