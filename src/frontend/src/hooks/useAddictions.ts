import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  AddAddictionRequest,
  Addiction,
  AddictionId,
  LogRelapseRequest,
  StreakStats,
  TimelineEvent,
} from "../types";

export function useAddictions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Addiction[]>({
    queryKey: ["addictions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAddictions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddAddiction() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: AddAddictionRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addAddiction(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["addictions"] });
    },
  });
}

export function useRemoveAddiction() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (addictionId: AddictionId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteAddiction(addictionId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["addictions"] });
    },
  });
}

export function useRenameAddiction() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, name }: { id: AddictionId; name: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.renameAddiction(id, name);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["addictions"] });
    },
  });
}

export function useLogRelapse() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: LogRelapseRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.recordRelapse(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["addictions"] });
      qc.invalidateQueries({ queryKey: ["streakStats"] });
      qc.invalidateQueries({ queryKey: ["timeline"] });
    },
  });
}

export function useStreakStats(addictionId: AddictionId | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<StreakStats | null>({
    queryKey: ["streakStats", addictionId?.toString()],
    queryFn: async () => {
      if (!actor || addictionId === undefined) return null;
      return actor.getStreakStats(addictionId);
    },
    enabled: !!actor && !isFetching && addictionId !== undefined,
  });
}

export function useTimeline(addictionId: AddictionId | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<TimelineEvent[]>({
    queryKey: ["timeline", addictionId?.toString()],
    queryFn: async () => {
      if (!actor || addictionId === undefined) return [];
      return actor.getTimeline(addictionId);
    },
    enabled: !!actor && !isFetching && addictionId !== undefined,
  });
}
