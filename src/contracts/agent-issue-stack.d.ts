import * as React from "react";

export interface AgentIssueStackProps extends Omit<React.HTMLAttributes<HTMLElement>, "demo" | "className" | "style" | "children" | "ref"> {
  demo?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}

/**
 * Agent Issue Stack — Issues your agents found or are working on, one card at a time – kind, pull request, priority, users touched and the agent on it, as a stack or a cycling strip
 */
export declare const AgentIssueStack: React.FC<AgentIssueStackProps | (Partial<AgentIssueStackProps> & { demo: true })>;
export declare const AgentIssueStackRaw: React.FC<AgentIssueStackProps>;
export declare const AgentIssueStackDemo: React.FC<Partial<AgentIssueStackProps>>;

export default AgentIssueStack;
