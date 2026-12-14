export type AgentRole =
  | 'Agent A (Backend)'
  | 'Agent B (Frontend)'
  | 'Teammate C (Pitch/Ops)';

export interface HandoverRequest {
  projectId: string;
  role: AgentRole;
  note: string;
}

export interface BriefingRequest {
  projectId: string;
  role: AgentRole;
  currentTaskCue: string;
  geniffyEnabled: boolean;
}

export interface StructuredBriefing {
  nextPriorityTask: string;
  deadEndsToAvoid: string[];
  verifiedDecisions: string[];
  rawMemoryUsed: string;
  geniffyActive: boolean;
}
