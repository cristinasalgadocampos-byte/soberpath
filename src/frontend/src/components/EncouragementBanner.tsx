import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

interface EncouragementBannerProps {
  message: string;
  isRelapse?: boolean;
  className?: string;
}

export function EncouragementBanner({
  message,
  isRelapse = false,
  className,
}: EncouragementBannerProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl px-5 py-4 flex items-start gap-3 animate-fade-up",
        isRelapse
          ? "bg-destructive/10 border border-destructive/25"
          : "bg-primary/10 border border-primary/25",
        className,
      )}
    >
      {/* Subtle gradient overlay */}
      <div
        className={cn(
          "absolute inset-0 pointer-events-none",
          isRelapse ? "gradient-amber-subtle" : "gradient-teal-subtle",
        )}
        aria-hidden="true"
      />

      <div
        className={cn(
          "mt-0.5 shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
          isRelapse ? "bg-destructive/20" : "bg-primary/20",
        )}
        aria-hidden="true"
      >
        {isRelapse ? (
          <span className="text-base">🌅</span>
        ) : (
          <Sparkles
            className={cn(
              "w-4 h-4",
              isRelapse ? "text-destructive" : "text-primary",
            )}
            aria-hidden="true"
          />
        )}
      </div>

      <p
        className={cn(
          "relative text-sm font-body leading-relaxed font-medium",
          isRelapse ? "text-destructive" : "text-primary",
        )}
      >
        {message}
      </p>
    </div>
  );
}
