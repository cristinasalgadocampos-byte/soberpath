import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Heart, Shield, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Shield,
    title: "Private by design",
    desc: "Your journey lives on a decentralized network. No company stores or sells your data.",
  },
  {
    icon: Heart,
    title: "Compassion-first",
    desc: "Relapses are part of recovery. We track them without judgment so you can keep going.",
  },
  {
    icon: Sparkles,
    title: "Celebrate every day",
    desc: "Milestones at 7 days, 30 days, 100 days — and encouragement every single morning.",
  },
];

export function LoginPage() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoading = loginStatus === "logging-in";

  return (
    <div
      className="min-h-screen flex flex-col bg-background"
      data-ocid="login.page"
    >
      {/* Subtle ambient gradient */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.72 0.16 215 / 0.12), transparent 70%)",
        }}
      />

      <div className="relative flex-1 flex flex-col items-center justify-center px-4 py-16">
        {/* Logo mark */}
        <div className="mb-8 flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center elevation-soft">
            <Heart className="w-8 h-8 text-primary" />
          </div>
          <div className="text-center">
            <h1 className="font-display text-4xl font-semibold text-foreground tracking-tight">
              Sober<span className="text-primary">Path</span>
            </h1>
            <p className="mt-2 text-muted-foreground text-lg">
              Your companion on the path to freedom.
            </p>
          </div>
        </div>

        {/* Hero card */}
        <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 elevation-card">
          <h2 className="font-display text-2xl font-medium text-foreground text-center mb-2">
            Start your journey
          </h2>
          <p className="text-muted-foreground text-center text-sm mb-8 leading-relaxed">
            Track your sobriety with dignity. No judgment, no shame — just one
            day at a time.
          </p>

          <Button
            onClick={login}
            disabled={isLoading}
            className="w-full h-12 text-base font-semibold transition-smooth"
            data-ocid="login.primary_button"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Connecting…
              </span>
            ) : (
              "Sign in with Internet Identity"
            )}
          </Button>

          <p className="mt-4 text-xs text-muted-foreground text-center leading-relaxed">
            Internet Identity is a secure, passwordless login. Your data belongs
            only to you.
          </p>
        </div>

        {/* Pillars */}
        <div className="mt-12 w-full max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="bg-card/60 border border-border rounded-xl p-5 flex flex-col gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-muted-foreground text-xs leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
