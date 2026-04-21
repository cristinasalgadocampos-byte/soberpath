import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useRouter } from "@tanstack/react-router";
import { LogOut, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AddictionSettings } from "../components/AddictionSettings";
import { useAddAddiction } from "../hooks/useAddictions";

export function SettingsPage() {
  const router = useRouter();
  const { clear } = useInternetIdentity();
  const [newName, setNewName] = useState("");
  const addAddiction = useAddAddiction();

  async function handleAddAddiction(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    await addAddiction.mutateAsync({ name: trimmed });
    toast.success(`"${trimmed}" added to your tracker`);
    setNewName("");
  }

  function handleLogout() {
    clear();
    router.navigate({ to: "/" });
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-xl px-4 py-8 space-y-8">
        {/* Header */}
        <div data-ocid="settings.page">
          <h1 className="font-display text-2xl font-bold text-foreground">
            Settings
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your tracked addictions and account.
          </p>
        </div>

        {/* Add new addiction */}
        <section
          className="rounded-xl border border-border/60 bg-card p-5 elevation-card space-y-4"
          aria-labelledby="add-addiction-heading"
        >
          <h2
            id="add-addiction-heading"
            className="font-display font-semibold text-foreground"
          >
            Add an Addiction
          </h2>
          <form onSubmit={handleAddAddiction} className="flex gap-3">
            <div className="flex-1 space-y-1">
              <Label htmlFor="addiction-name" className="sr-only">
                Addiction name
              </Label>
              <Input
                id="addiction-name"
                placeholder="e.g. Smoking, Alcohol, Sugar…"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="bg-background border-input"
                data-ocid="settings.addiction_name_input"
                aria-label="New addiction name"
              />
            </div>
            <Button
              type="submit"
              disabled={!newName.trim() || addAddiction.isPending}
              data-ocid="settings.add_addiction_button"
              className="shrink-0"
            >
              <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />
              Add
            </Button>
          </form>
        </section>

        {/* Tracked addictions list */}
        <section aria-labelledby="tracked-heading" className="space-y-3">
          <h2
            id="tracked-heading"
            className="font-display font-semibold text-foreground px-1"
          >
            Tracked Addictions
          </h2>
          <AddictionSettings />
        </section>

        <Separator className="my-2" />

        {/* Account */}
        <section
          className="rounded-xl border border-border/60 bg-card p-5 elevation-soft space-y-4"
          aria-labelledby="account-heading"
        >
          <h2
            id="account-heading"
            className="font-display font-semibold text-foreground"
          >
            Account
          </h2>
          <p className="text-sm text-muted-foreground">
            You're securely signed in with Internet Identity. Signing out will
            return you to the login screen.
          </p>
          <Button
            variant="outline"
            className="w-full border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive/60"
            onClick={handleLogout}
            data-ocid="settings.logout_button"
          >
            <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
            Sign Out
          </Button>
        </section>

        {/* Footer note */}
        <p className="text-center text-xs text-muted-foreground pb-4">
          Your data is stored securely on the Internet Computer blockchain —
          only you can access it.
        </p>
      </div>
    </div>
  );
}
