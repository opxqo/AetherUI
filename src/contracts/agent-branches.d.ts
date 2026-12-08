import * as React from "react";

export interface AgentBranchesProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Branches — One agent run that forks into sub-agents and joins back, drawn like a git graph – lanes curve out in their own colour, work runs in parallel, the lead waits at the join
 */
export declare const AgentBranches: React.FC<AgentBranchesProps | (Partial<AgentBranchesProps> & { demo: true })>;
export declare const AgentBranchesRaw: React.FC<AgentBranchesProps>;
export declare const AgentBranchesDemo: React.FC<Partial<AgentBranchesProps>>;

export default AgentBranches;
