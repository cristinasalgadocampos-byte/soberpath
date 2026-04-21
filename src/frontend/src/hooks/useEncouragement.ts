import { useMemo } from "react";

const MESSAGES_BY_DAYS: { minDays: number; messages: string[] }[] = [
  {
    minDays: 0,
    messages: [
      "Every journey begins with a single step. You've taken yours.",
      "Today is day one of the rest of your life. You're doing it.",
      "The courage to begin is the greatest gift you can give yourself.",
      "You are not your past. You are the choices you make right now.",
      "Starting is the hardest part. You're already past that.",
    ],
  },
  {
    minDays: 3,
    messages: [
      "Three days strong. Your body is already beginning to heal.",
      "Every hour you choose yourself is a victory. You've had many.",
      "The first week is the hardest. You're proving you can do hard things.",
      "You're building something beautiful — one day at a time.",
    ],
  },
  {
    minDays: 7,
    messages: [
      "A full week of choosing yourself. That's remarkable.",
      "Seven days of strength. Your future self is grateful.",
      "You've made it through the hardest stretch. Keep going.",
      "One week down. You are stronger than you know.",
    ],
  },
  {
    minDays: 14,
    messages: [
      "Two weeks of clarity. Your mind is sharper, your heart lighter.",
      "Fourteen days of commitment. This is who you're becoming.",
      "You've proven you can do this for weeks. Now do it for one more day.",
    ],
  },
  {
    minDays: 30,
    messages: [
      "A full month. That's not willpower — that's character.",
      "Thirty days of showing up for yourself. Extraordinary.",
      "One month strong. The neural pathways are rewiring. You're healing.",
      "You've given yourself the gift of a month. Keep building.",
    ],
  },
  {
    minDays: 60,
    messages: [
      "Two months of freedom. You're building a new life.",
      "Sixty days — your habits are shifting at the cellular level.",
      "You've changed. Not perfectly, but profoundly.",
    ],
  },
  {
    minDays: 100,
    messages: [
      "100 days. One hundred mornings of choosing yourself.",
      "Triple digits. You are living proof that change is possible.",
      "A hundred days of courage. The world is better with you in it, clear-eyed.",
    ],
  },
  {
    minDays: 365,
    messages: [
      "A full year. A whole revolution around the sun, sober.",
      "365 days of freedom. You have rebuilt yourself from the inside out.",
      "One year. This is who you are now — someone who keeps promises to themselves.",
    ],
  },
];

const RELAPSE_MESSAGES = [
  "A relapse is not the end of your story. It's one chapter.",
  "Setbacks are part of almost every recovery. You're still here — that matters.",
  "Compassion for yourself is not weakness. It's the foundation of real change.",
  "You came back. That's what counts.",
  "The path is rarely straight. What matters is that you're still on it.",
];

function pickMessage(messages: string[], seed: number): string {
  return messages[Math.abs(seed) % messages.length];
}

export function useEncouragement(
  currentDays: number,
  hasRecentRelapse = false,
) {
  return useMemo(() => {
    if (hasRecentRelapse) {
      const seed = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
      return pickMessage(RELAPSE_MESSAGES, seed);
    }

    // Find the highest applicable tier
    const tiers = [...MESSAGES_BY_DAYS].reverse();
    const tier =
      tiers.find((t) => currentDays >= t.minDays) ?? MESSAGES_BY_DAYS[0];
    const seed = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    return pickMessage(tier.messages, seed);
  }, [currentDays, hasRecentRelapse]);
}

export function getEncouragementForDays(days: number): string {
  const tiers = [...MESSAGES_BY_DAYS].reverse();
  const tier = tiers.find((t) => days >= t.minDays) ?? MESSAGES_BY_DAYS[0];
  const seed = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  return tier.messages[Math.abs(seed) % tier.messages.length];
}
