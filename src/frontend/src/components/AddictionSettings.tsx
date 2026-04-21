import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Check, Pencil, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAddictions,
  useRemoveAddiction,
  useRenameAddiction,
} from "../hooks/useAddictions";
import type { Addiction } from "../types";

interface AddictionRowProps {
  addiction: Addiction;
  index: number;
  onDelete: (id: bigint) => void;
  isDeleting: boolean;
}

function AddictionRow({
  addiction,
  index,
  onDelete,
  isDeleting,
}: AddictionRowProps) {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(addiction.name);
  const rename = useRenameAddiction();

  async function handleRenameSubmit() {
    const trimmed = draftName.trim();
    if (!trimmed || trimmed === addiction.name) {
      setEditing(false);
      setDraftName(addiction.name);
      return;
    }
    await rename.mutateAsync({ id: addiction.id, name: trimmed });
    toast.success(`Renamed to "${trimmed}"`);
    setEditing(false);
  }

  function handleCancel() {
    setDraftName(addiction.name);
    setEditing(false);
  }

  const relapseCount = Number(addiction.totalRelapses);

  return (
    <div
      className="flex items-center gap-3 rounded-xl border border-border/60 bg-card px-4 py-3 elevation-soft transition-smooth"
      data-ocid={`settings.addiction_item.${index}`}
    >
      {editing ? (
        <>
          <Input
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleRenameSubmit();
              if (e.key === "Escape") handleCancel();
            }}
            className="flex-1 bg-background"
            autoFocus
            data-ocid={`settings.rename_input.${index}`}
            aria-label={`Rename ${addiction.name}`}
          />
          <Button
            size="icon"
            variant="ghost"
            onClick={handleRenameSubmit}
            disabled={rename.isPending}
            aria-label="Save new name"
            data-ocid={`settings.rename_save_button.${index}`}
            className="shrink-0 text-primary hover:text-primary"
          >
            <Check className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleCancel}
            aria-label="Cancel rename"
            data-ocid={`settings.rename_cancel_button.${index}`}
            className="shrink-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </>
      ) : (
        <>
          <div className="flex flex-1 flex-col min-w-0">
            <span className="font-display font-semibold text-foreground truncate">
              {addiction.name}
            </span>
            <span className="text-xs text-muted-foreground">
              {relapseCount === 0
                ? "No relapses recorded"
                : `${relapseCount} relapse${relapseCount > 1 ? "s" : ""} logged`}
            </span>
          </div>

          {Number(addiction.milestones.length) > 0 && (
            <Badge
              variant="outline"
              className="shrink-0 border-accent/40 text-accent text-xs"
            >
              {addiction.milestones.length} milestone
              {addiction.milestones.length > 1 ? "s" : ""}
            </Badge>
          )}

          <Button
            size="icon"
            variant="ghost"
            onClick={() => setEditing(true)}
            aria-label={`Rename ${addiction.name}`}
            data-ocid={`settings.edit_button.${index}`}
            className="shrink-0 text-muted-foreground hover:text-foreground"
          >
            <Pencil className="h-4 w-4" />
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                aria-label={`Delete ${addiction.name}`}
                data-ocid={`settings.delete_button.${index}`}
                className="shrink-0 text-muted-foreground hover:text-destructive"
                disabled={isDeleting}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent data-ocid={`settings.delete_dialog.${index}`}>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete "{addiction.name}"?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently remove all history, milestones, and
                  streak data for <strong>{addiction.name}</strong>. This action
                  cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel
                  data-ocid={`settings.delete_cancel_button.${index}`}
                >
                  Keep it
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => onDelete(addiction.id)}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  data-ocid={`settings.delete_confirm_button.${index}`}
                >
                  Yes, delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </div>
  );
}

export function AddictionSettings() {
  const { data: addictions, isLoading } = useAddictions();
  const remove = useRemoveAddiction();

  async function handleDelete(id: bigint) {
    await remove.mutateAsync(id);
    toast.success("Addiction removed");
  }

  if (isLoading) {
    return (
      <div className="space-y-3" data-ocid="settings.addictions.loading_state">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (!addictions || addictions.length === 0) {
    return (
      <div
        className="rounded-xl border border-border/60 bg-card/60 py-10 text-center"
        data-ocid="settings.addictions.empty_state"
      >
        <span className="block text-4xl mb-3" aria-hidden="true">
          🌿
        </span>
        <p className="font-display font-semibold text-foreground">
          Nothing tracked yet
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Add an addiction above to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3" data-ocid="settings.addictions.list">
      {addictions.map((addiction, i) => (
        <AddictionRow
          key={addiction.id.toString()}
          addiction={addiction}
          index={i + 1}
          onDelete={handleDelete}
          isDeleting={remove.isPending}
        />
      ))}
    </div>
  );
}
