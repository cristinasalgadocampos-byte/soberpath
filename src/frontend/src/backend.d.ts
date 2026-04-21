import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AddAddictionRequest {
    name: string;
}
export interface TimelineEvent {
    kind: {
        __kind__: "relapse";
        relapse: string | null;
    } | {
        __kind__: "start";
        start: null;
    } | {
        __kind__: "milestone";
        milestone: MilestoneKind;
    };
    occurredAt: Timestamp;
}
export type Timestamp = bigint;
export interface StreakStats {
    currentStreakDays: bigint;
    totalRelapses: bigint;
    longestStreakDays: bigint;
}
export interface LogRelapseRequest {
    addictionId: AddictionId;
    note?: string;
}
export type AddictionId = bigint;
export interface Relapse {
    note?: string;
    occurredAt: Timestamp;
}
export interface Milestone {
    kind: MilestoneKind;
    achievedAt: Timestamp;
}
export interface Addiction {
    id: AddictionId;
    streakStart: Timestamp;
    relapses: Array<Relapse>;
    name: string;
    totalRelapses: bigint;
    longestStreakNs: bigint;
    milestones: Array<Milestone>;
}
export enum MilestoneKind {
    days30 = "days30",
    days7 = "days7",
    days100 = "days100"
}
export interface backendInterface {
    addAddiction(req: AddAddictionRequest): Promise<Addiction>;
    deleteAddiction(addictionId: AddictionId): Promise<boolean>;
    getAddiction(addictionId: AddictionId): Promise<Addiction | null>;
    getEncouragement(addictionId: AddictionId): Promise<string>;
    getStreakStats(addictionId: AddictionId): Promise<StreakStats | null>;
    getTimeline(addictionId: AddictionId): Promise<Array<TimelineEvent>>;
    listAddictions(): Promise<Array<Addiction>>;
    listMilestones(addictionId: AddictionId): Promise<Array<Milestone>>;
    recordRelapse(req: LogRelapseRequest): Promise<Addiction | null>;
    renameAddiction(addictionId: AddictionId, newName: string): Promise<boolean>;
}
