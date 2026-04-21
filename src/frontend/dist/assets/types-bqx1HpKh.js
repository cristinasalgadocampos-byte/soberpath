const MILESTONES = [
  {
    kind: "days7",
    label: "1 Week",
    days: 7,
    icon: "🌱",
    color: "text-primary"
  },
  {
    kind: "days30",
    label: "1 Month",
    days: 30,
    icon: "🌿",
    color: "text-primary"
  },
  {
    kind: "days100",
    label: "100 Days",
    days: 100,
    icon: "✨",
    color: "text-accent"
  }
];
function getMilestoneDisplay(kind) {
  return MILESTONES.find((m) => m.kind === kind) ?? MILESTONES[0];
}
function nsToMs(ns) {
  return Number(ns / 1000000n);
}
function nsToDate(ns) {
  return new Date(nsToMs(ns));
}
function streakDaysFromStart(streakStartNs) {
  const startMs = nsToMs(streakStartNs);
  const nowMs = Date.now();
  return Math.floor((nowMs - startMs) / (1e3 * 60 * 60 * 24));
}
function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
export {
  MILESTONES as M,
  formatDate as f,
  getMilestoneDisplay as g,
  nsToDate as n,
  streakDaysFromStart as s
};
