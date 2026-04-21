import type { backendInterface, Addiction, MilestoneKind, Milestone, Relapse, StreakStats, TimelineEvent } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000); // nanoseconds
const day = BigInt(86_400_000_000_000); // 1 day in nanoseconds

const sampleAddictions: Addiction[] = [
  {
    id: BigInt(1),
    name: "Smoking",
    streakStart: now - day * BigInt(47),
    totalRelapses: BigInt(2),
    longestStreakNs: day * BigInt(47),
    milestones: [
      { kind: "days7" as unknown as MilestoneKind, achievedAt: now - day * BigInt(40) },
      { kind: "days30" as unknown as MilestoneKind, achievedAt: now - day * BigInt(17) },
    ],
    relapses: [],
  },
  {
    id: BigInt(2),
    name: "Alcohol",
    streakStart: now - day * BigInt(8),
    totalRelapses: BigInt(1),
    longestStreakNs: day * BigInt(22),
    milestones: [
      { kind: "days7" as unknown as MilestoneKind, achievedAt: now - day * BigInt(1) },
    ],
    relapses: [],
  },
];

export const mockBackend: backendInterface = {
  listAddictions: async () => sampleAddictions,

  addAddiction: async (req) => ({
    id: BigInt(3),
    name: req.name,
    streakStart: now,
    totalRelapses: BigInt(0),
    longestStreakNs: BigInt(0),
    milestones: [],
    relapses: [],
  }),

  deleteAddiction: async () => true,

  getAddiction: async (id) => sampleAddictions.find((a) => a.id === id) ?? null,

  getEncouragement: async () =>
    "You're doing incredible. Every single day is a victory worth celebrating. Keep going — you're stronger than you know.",

  getStreakStats: async (id): Promise<StreakStats | null> => {
    const addiction = sampleAddictions.find((a) => a.id === id);
    if (!addiction) return null;
    const currentStreakDays = id === BigInt(1) ? BigInt(47) : BigInt(8);
    return {
      currentStreakDays,
      totalRelapses: addiction.totalRelapses,
      longestStreakDays: id === BigInt(1) ? BigInt(47) : BigInt(22),
    };
  },

  getTimeline: async (id): Promise<Array<TimelineEvent>> => {
    const events: TimelineEvent[] = [
      {
        kind: { __kind__: "start", start: null },
        occurredAt: now - day * BigInt(47),
      },
      {
        kind: { __kind__: "milestone", milestone: "days7" as unknown as MilestoneKind },
        occurredAt: now - day * BigInt(40),
      },
      {
        kind: { __kind__: "milestone", milestone: "days30" as unknown as MilestoneKind },
        occurredAt: now - day * BigInt(17),
      },
    ];
    return events;
  },

  listMilestones: async (id): Promise<Array<Milestone>> => {
    const addiction = sampleAddictions.find((a) => a.id === id);
    return addiction?.milestones ?? [];
  },

  recordRelapse: async (req) => {
    const addiction = sampleAddictions.find((a) => a.id === req.addictionId);
    return addiction ?? null;
  },

  renameAddiction: async () => true,
};
