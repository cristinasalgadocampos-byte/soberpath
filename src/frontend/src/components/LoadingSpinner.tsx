import { Heart } from "lucide-react";

interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
}

export function LoadingSpinner({
  message = "Loading…",
  fullScreen = false,
}: LoadingSpinnerProps) {
  const content = (
    <div
      className="flex flex-col items-center gap-4"
      data-ocid="app.loading_state"
    >
      <div className="relative w-12 h-12">
        {/* Outer ring */}
        <svg
          className="absolute inset-0 animate-spin"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke="currentColor"
            strokeWidth="3"
            className="text-border opacity-30"
          />
          <path
            d="M24 4a20 20 0 0 1 20 20"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className="text-primary"
          />
        </svg>
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Heart className="w-5 h-5 text-primary/60" />
        </div>
      </div>
      <p className="text-muted-foreground text-sm font-medium">{message}</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-16">{content}</div>
  );
}
