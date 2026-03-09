// StuckNoMore - Type definitions

export type StudentStatus = "final_year" | "graduate";

export type UserState =
  | "right_effort_wrong_direction"
  | "right_direction_weak_execution"
  | "too_scattered"
  | "too_early_to_judge"
  | "almost_job_ready";

export type Verdict = "continue" | "narrow_focus" | "switch";

export interface DiagnosisFormData {
  email?: string;
  status: StudentStatus;
  degree: string;
  branch: string;
  learningNow: string;
  learningSinceMonths: number;
  hoursPerWeek: number;
  hasProjects: boolean;
  projectLinks?: string;
  biggestConfusion: string;
  hardestThingNow: string;
}

export interface ActionPlanWeek {
  week: number;
  focus: string;
  tasks: string[];
}

export interface ClarityReport {
  state: UserState;
  verdict: Verdict;
  honestFeedback: string;
  stopDoing: string[];
  doNext: string[];
  actionPlan: ActionPlanWeek[];
  checkpointStatement: string;
}
