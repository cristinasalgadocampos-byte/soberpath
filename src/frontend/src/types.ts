// Re-export types from backend.d.ts + add frontend-specific helpers
export type {
  Addiction,
  AddictionId,
  AddAddictionRequest,
  LogRelapseRequest,
  Relapse,
  Milestone,
  MilestoneKind,
  TimelineEvent,
  Timestamp,
  StreakStats,
} from "./backend.d";

export { MilestoneKind as MilestoneKindEnum } from "./backend.d";

// Frontend-specific display types
export interface MilestoneDisplay {
  kind: string;
  label: string;
  days: number;
  icon: string;
  color: string;
}

export const MILESTONES: MilestoneDisplay[] = [
  {
    kind: "days7",
    label: "1 Week",
    days: 7,
    icon: "🌱",
    color: "text-primary",
  },
  {
    kind: "days30",
    label: "1 Month",
    days: 30,
    icon: "🌿",
    color: "text-primary",
  },
  {
    kind: "days100",
    label: "100 Days",
    days: 100,
    icon: "✨",
    color: "text-accent",
  },
];

export function getMilestoneDisplay(kind: string): MilestoneDisplay {
  return MILESTONES.find((m) => m.kind === kind) ?? MILESTONES[0];
}

export function nsToMs(ns: bigint): number {
  return Number(ns / 1_000_000n);
}

export function nsToDate(ns: bigint): Date {
  return new Date(nsToMs(ns));
}

export function streakDaysFromStart(streakStartNs: bigint): number {
  const startMs = nsToMs(streakStartNs);
  const nowMs = Date.now();
  return Math.floor((nowMs - startMs) / (1000 * 60 * 60 * 24));
}

export function longestStreakDays(longestStreakNs: bigint): number {
  return Math.floor(Number(longestStreakNs) / (1e9 * 60 * 60 * 24));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDuration(days: number): string {
  if (days === 0) return "Starting today";
  if (days === 1) return "1 day";
  if (days < 7) return `${days} days`;
  if (days < 30) {
    const weeks = Math.floor(days / 7);
    const rem = days % 7;
    return rem > 0
      ? `${weeks}w ${rem}d`
      : `${weeks} week${weeks > 1 ? "s" : ""}`;
  }
  if (days < 365) {
    const months = Math.floor(days / 30);
    return `${months} month${months > 1 ? "s" : ""}`;
  }
  const years = Math.floor(days / 365);
  const remMonths = Math.floor((days % 365) / 30);
  return remMonths > 0
    ? `${years}y ${remMonths}m`
    : `${years} year${years > 1 ? "s" : ""}`;
}
